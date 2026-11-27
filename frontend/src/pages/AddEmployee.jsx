import {  useState } from 'react'; 
import {useNavigate} from "react-router-dom";
import axios from 'axios';



const AddEmployee = () => {

  const navigate = useNavigate(); //chage page after saving

//names matching the backend-employeecontroller-update employee method
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [position, setPosition] = useState("");
  const [salary, setSalary] = useState("");
  const [joining, setJoining] = useState("");
  const [department, setDepartment] = useState("");

  const [error, setError] = useState();
  



 const handleSubmit = async (e) => {
    e.preventDefault(); //stopping the form from reloading the page
    setError("");

    const token = sessionStorage.getItem("token");
      if(!token) {
        setError("Please log in before viewing employees.")
        return;
      }
     try {
      //POST method,uses the exact filed snames from postman
       const response = await axios.post(
        "http://localhost:3000/api/v1/emp/employees",
        {
          
            first_name : firstName,
            lat_name: lastName,
            position,
            salary: Number(salary),
            date_of_joining : joining,
            department,
          }, 

          
          {headers:{Authorization: `Bearer ${token}`}}
        );
       
      console.log(response.data);
      navigate('/employees');
        
    } catch(err){
    
      setError(
        err.response?.data?.message || 
        err.message || 
      "Could not add employee"
    );
    }  
  };
  return (
    <div className='animate-fade-in'>
      <div className='flex flex-col sm:flex-row jsutify-between items-start sm:items-center gap-4 mb-8'>
      <h1>AddEmployee</h1>
      <form onSubmit={handleSubmit} className="card p-5 sm:p-6 max-w-3xl space-y-4">
        {error && <p className='text-red-700'>{error}</p>}
        <div>
        {/*USED AI TO CORRECT */}
        <input type="text" placeholder="First Name" value={firstName} 
        on onChange={(e) => setFirstName(e.target.value)}required/>

        <input type="text" placeholder="Last Name" value={lastName} 
        on onChange={(e) => setFirstName(e.target.value)}required/>

        <input type="text" palceholder="Email Id" value={emailId} 
        on onChange={(e) => setFirstName(e.target.value)}required/>

        <input type="text" placeholder="Position" value={position} 
        on onChange={(e) => setFirstName(e.target.value)}required/>

        <input type="number" placeholder="Salary" value={salary} 
        on onChange={(e) => setFirstName(e.target.value)}required/>

        <input type="date" placeholder="Date of Joining" value={joining} 
        on onChange={(e) => setFirstName(e.target.value)}required/>

        <input type="text" placeholder="Department" value={department} 
        on onChange={(e) => setFirstName(e.target.value)}required/>

        <div className="flex justify-end gap-3">
         <button onClickc={()=> navigate(-1)} className="p-2 rounded-lg hover:bg-slate-100 transition-colors
             text-slate-400 hover:text-slate-600">
              < X className="w-5 h-5"/>Cancel
          </button >
          <button className="p-2 rounded-lg hover:bg-slate-100 transition-colors
             text-slate-400 hover:text-slate-600" >
              Add Employee

          </button>
      </div>
      </div>

      </form>
            
       </div>
    </div>
  )
}

export default AddEmployee
