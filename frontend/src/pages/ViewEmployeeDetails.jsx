import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_URL } from "../config";
import axios from "axios";


const ViewEmployeeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const[employee, setEmployee] = useState(null) //storing one meployee obj after it is loaded
  const[loading, setLoading] = useState(true) //tracking the request staus
  const [error, setError] = useState(null); //store a request err msg
  

  useEffect(() => {
  //getting the employee data
  const fetchEmployee = async () => {
    const token = sessionStorage.getItem("token");
    try{
      const response = await axios.get(
        `${API_URL}/api/v1/emp/employees/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`} },
        
      );
      setEmployee(response.data.employee);
    } catch (err) {
      setError(err.response?.data?.message || err.message);   
    }finally {
      setLoading(false);
     }
    };
    fetchEmployee();
  }, [id]);

  if (loading) return <p>Loading employee details...</p>; 
  if (error)  return <p>Error: {error}</p>; 
  if (!employee) return <p>No employee details found.</p>; 

  const formatDate = (d) => {
    return d ? new Date(d).toLocaleDateString() : "N/A";
  };
  const formatSalary = (s) => 
    typeof s === "number" 
   ? s.toLocaleString("en-CA", { style: "currency", currency: "CAD" }) : "N/A";

  return (
    <div className="animate-fade-in card p-6 max-w-2xl">
    <div className="flex items-center gap-4 mb-6">
      {employee.profile_picture ? (
        <img
          src={`${API_URL}/${employee.profile_picture}`}
          alt={`${employee.first_name} ${employee.last_name}`}
          className="w-24 h-24 rounded-full object-cover"
        />
      ) : (
        <div className="w-24 h-24 rounded-full bg-slate-300 flex items-center justify-center text-2xl">
          {employee.first_name?.[0]}{employee.last_name?.[0]}
        </div>
      )}
      <h1 className="text-2xl font-semibold">
        {employee.first_name} {employee.last_name}
        </h1>
        </div>
        <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <dt className="font-medium text-slate-600">Email</dt>
            <dd className="text-slate-900">{employee.email}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-600">Position</dt>
            <dd className="text-slate-900">{employee.position}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-600">Department</dt>  
            <dd className="text-slate-900">{employee.department}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-600">Salary</dt>
            <dd className="text-slate-900">{formatSalary(employee.salary)}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-600">Date of Joining</dt>
            <dd className="text-slate-900">{formatDate(employee.date_of_joining)}</dd>
          </div>
        </dl>

        <div className="mt-6 flex gap-4">
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            onClick={() => navigate(`/employees/edit/${employee._id}`)}>
            Edit Employee
          </button>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            onClick={() => navigate("/employees")}>
            Back to Employees
          </button>
              
        </div>  
   
    </div>
   
  );
};

export default ViewEmployeeDetails