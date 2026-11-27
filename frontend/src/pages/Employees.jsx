import {  useEffect, useState } from "react";
import axios from 'axios';
import { PenLineIcon, Plus, Search , Trash2Icon } from "lucide-react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


const Employees = () => {
  //storing the employees records returned by backend
  const[employees, setEmployees] = useState ([]);

  //trakcing whetherw the API request is still running
  const[loading, setLoading] = useState(true);

  //store an error messasge if the request faisl
  const[error, setError] = useState(null);

  //search bar
  const[search, setSearch] = useState("");

  //navigating to add employee page
  const navigate = useNavigate();


  useEffect(() => {
    //defining the async fun that will request employees
    const fetchEmployees = async () => {
      
      //token saved during login
      const token = sessionStorage.getItem("token");
      if(!token) {
        setError("Please log in before viewing employees.");
        setLoading(false);
        return;
      }
     try {
      //USED AI TO FIX
      //requesting employees from the backend
      const response = await axios.get(
        'http://localhost:3000/api/v1/emp/employees',
        {
          headers:{
            Authorization: `Bearer ${token}`,
          },
        });
      //Inspecting the response before choosing the employee-array field
      console.log("Employee API response:", response.data);
                                       //.then(response => {
        //adding setemployees here after confirming the response  
        setEmployees(response.data.employees)           //USED AI TO CORRECT                    
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally { 
        setLoading(false);
      }
    };
      fetchEmployees()
        

    }, []);
    //when employee id delted
    const handleDelete = async (id) =>{
      const token = sessionStorage.getItem("token");
      try{
        await axios.delete(
          `http://localhost:3000/api/v1/emp/employees?eid=${id}`,

          { headers: { Authorization: `Bearer ${token}`}}
        );
        setEmployees((prev) => prev.filter((emp) => emp._id !== id));
      }
      catch(err) {
        setError(err.response?.data?.message || err.message);
      }

    };
    

    //showing the feedback whilem waitng for the backend
    if(loading) {
      return <p>Loading employees....</p>;
    }
    //displaying the error instead of leaving the page blank.
    if(error){
      return<p>Error: {error}</p>;
    }  

  return (
    <div className="animate-fade-in">
      {/*----header---- */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
            <h1 className="page-title">Employees</h1>  
              {/*employee rendering will be added after checking the API response. */}
              <p className="page-subtitle">Manage Team Memebers</p>

        </div>
          <button onClick={()=> navigate('/addemployee')} 
          className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center">
            <Plus size={16} />
            Add Employees
          </button>
      </div>
      {/*-----search bar----- */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 transform-translate-y-1/2 text-slate-400 w-4 h-4"/>
          <input placeholder="Search employees..."
          className="w-full pl-10!" onChange={(e)=>setSearch(e.target.value)} value={search}/>
          
        </div>
        
      </div>

      {/*-----Add Employee ----- */}  {/**USED AI TO CORRECT */}
     {employees.length === 0 ? (
      <p className="text-slate-500">No employees yet.</p>
     ) : (
      <div className="overflow-x-auto card">
        <table className="w-full text-left">
          <thead>
            <tr>
              <th className="p-3">Photo</th>
              <th className="p-3">Name</th>
              <th className="p-3">Position</th>
              <th className="p-3">Department</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
        <tbody>
          {employees.map((emp) => (
     <tr key={emp._id} className="border-t-blue-800 border-e-slate-700 hover:bg-slate-900">
      <td className="p-3">
        <div className="w-10 h-10 rounded-full bg-linear-to-br from-pink-800 to-slate-800
        flex items-center justify-center-safe">
          <span className="text-sm font-medium text-green-950">
            {emp.first_name?.[0]}{emp.last_name?.[0]}
          </span>
        </div>
      </td>
      <td className="p-3 text-slate-900">{emp.first_name} {emp.last_name}</td>
      <td className="p-3 text-slate-800">{emp.position}</td>
      <td className="p-3">
        <span className="bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-700 rounded-lg">
          {emp.department}
        </span>
      </td>
      <td className="p-3">
        <div className="flex gap-2">
          <button onClick={() => navigate(`/editemployee/${emp._id}`)}
            className="p-2 bg-white text-slate-900 hover:text-fuchsia-600 rounded-xl shadow transition-all
            hover:scale-110">
              <PenLineIcon className="w-4 h-4"/>
          </button>
          <button onClick={() => {
            if (window.confirm("Delete this employee?")) handleDelete(emp._id);
          }}
          className="p-2 bg-white text-slate-900 hover:text-fuchsia-600 rounded-xl
          shadow transition-all hover:scale-105">

            <Trash2Icon className="w-4 h-4"/>

          </button>
        </div>
      </td>
     </tr>
     ))}
     </tbody>    
     </table>    
    </div>


  )}
  </div>
  )}
export default Employees;