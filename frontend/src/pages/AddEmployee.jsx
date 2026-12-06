import {  useState } from 'react'; 
import {useNavigate} from "react-router-dom";
import axios from 'axios';
import ImageUpload from '../components/ImageUploads';
import { API_URL } from '../config';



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
  const [picture, setPicture] = useState(null);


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
      //FormData at the submit time so it holds the current values
      const formData = new FormData();
      formData.append("first_name", firstName);
      formData.append("last_name", lastName);
      formData.append("email", emailId);
      formData.append("position", position);
      formData.append("salary", Number(salary));
      formData.append("date_of_joining", joining);
      formData.append("department", department);

      if(picture){
        formData.append("image", picture);
      }
      //POST method,uses the exact filed snames from postman
       const response = await axios.post(
        `${API_URL}/api/v1/emp/employees`,
      
        formData,  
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
        onChange={(e) => setFirstName(e.target.value)}required/>

        <input type="text" placeholder="Last Name" value={lastName} 
        onChange={(e) => setLastName(e.target.value)}required/>

        <input type="email" palceholder="Email Id" value={emailId} 
        onChange={(e) => setEmailId(e.target.value)}required/>

        <input type="text" placeholder="Position" value={position} 
        onChange={(e) => setPosition(e.target.value)}required/>

        <input type="number" placeholder="Salary" value={salary} 
        onChange={(e) => setSalary(e.target.value)}required/>

        <input type="date"  value={joining} 
        onChange={(e) => setJoining(e.target.value)}required/>

        <input type="text" placeholder="Department" value={department} 
        onChange={(e) => setDepartment(e.target.value)}required/>

        <ImageUpload onInput={setPicture}/>

        <div className="flex justify-end gap-3">
         <button type="submit" onClick={()=> navigate(-1)} className="p-2 rounded-lg hover:bg-slate-100 transition-colors
             text-slate-400 hover:text-slate-600">
              Cancel
          </button >
          <button type="submit" className="p-2 rounded-lg hover:bg-slate-100 transition-colors
             text-slate-400 hover:text-slate-600" >
              Add Employee

          </button>
      </div>
      </div>

      </form>
            
       </div>
    </div>
  );
};

export default AddEmployee
