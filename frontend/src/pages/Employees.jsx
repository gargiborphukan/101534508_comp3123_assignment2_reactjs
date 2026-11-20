import {  useEffect, useState } from "react";
import axios from 'axios';
import { Plus } from "lucide-react";
import { Search } from "lucide-react";


const Employees = () => {
  //storing the employees records returned by backend
  const[employees, setEmployees] = useState ([]);

  //trakcing whetherw the API request is still running
  const[loading, setLoading] = useState(true);

  //store an error messasge if the request faisl
  const[error, setError] = useState(null);

  //search bar
  const[search, setSearch] = useState("");



  useEffect(() => {
    //defining the async fun that will request employees
    const fetchEmployees = async () => {
      
      //token saved during login
      const token = sessionStorage.getItem("token");
      if(!token) {
        setError("Please log in before viewing employees.")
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
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally { 
        setLoading(false);
      }
    };
      fetchEmployees();

    }, []);
    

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
          <button className="btn-primary flex items-center gap-2 w-full
          sm:w-auto justify-center">
            <Plus size={16} />
            Add Employees
          </button>
      </div>
      {/*-----search bar----- */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 transform
          -translate-y-1/2 text-slate-400 w-4 h-4"/>
          <input placeholder="Search employees..."
          className="w-full pl-10!" onChange={(e)=>setSearch(e.target.value)} value={search}/>
          
        </div>
        
      </div>

      {/*-----Employee cards----- */}
      {loading ? (
        <div className="flex justify-center p-12">
          <div className="animate-spin h-8 w-8 border-2
           border-indigo-600 border-t-transparent rounded-full"/>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 
        xl:grid-cols-4 gap-4 sm:gap-5">
        
        </div>
      )}
    </div>
  );
};

export default Employees;