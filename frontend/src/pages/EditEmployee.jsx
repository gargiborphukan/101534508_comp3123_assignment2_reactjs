import { useCallback, useState,  useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import { Loader2Icon } from "lucide-react";
import ImageUpload from "../components/ImageUploads";
import {API_URL} from "../config"; //importing the backend url

const API = `${API_URL}/api/v1/emp/employees`;

const EditEmployee = () => {

  const navigate = useNavigate();
  const {id} = useParams(); //route for editemployee/:id

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [position, setPosition] = useState("");
  const [salary, setSalary] = useState("");
  const [joining, setJoining] = useState("");
  const [department, setDepartment] = useState("");
  const [savedPicture, setSavedPicture] = useState("")
  const [picture, setPicture] = useState(null);

  const [loading, setLoading] = useState(false)
  const[error, setError] = useState("");
  
  //loading the employess and filling the form
  useEffect(() =>{
    const fetchEmployee = async () => {
      const token = sessionStorage.getItem("token");
      if(!token) {
        setError("Please log in first");
        return;
      }
      try{
        const res = await axios.get(`${API}/${id}`, {
          headers:{
            Authorization: `Bearer ${token}`,
          },
        });
        const emp = res.data.employee;
        setFirstName(emp.first_name);
        setLastName(emp.last_name);
        setEmailId(emp.email);
        setPosition(emp.position);
        setSalary(emp.salary);
        setJoining(emp.date_of_joining ? emp.date_of_joining.split("T")[0]: "");
        setDepartment(emp.department);
        if(emp.profile_picture){
          setSavedPicture(`${API_URL}/${emp.profile_picture}`);
        }
      }catch (err) {
        setError(err.response?.data?.message || err.message);
      }
      
    };
    fetchEmployee();
  },  [id]);

  const handleSubmit = async (e) => {
      e.preventDefault();
      setError("");
      setLoading(true);

  const token = sessionStorage.getItem("token");
  
  try{
    const formData = new FormData();
    formData.append("first_name", firstName);
    formData.append("last_name",lastName);
    formData.append("email",emailId);
    formData.append("position",position);
    formData.append("salary",Number(salary));
    formData.append("date_of_joining",joining);
    formData.append("department",department);

    //appending the image if the user picked a new file
    if(picture)formData.append("image", picture);

    await axios.put(`${API}/${id}`, formData, {
       headers:{
            Authorization: `Bearer ${token}`},
    });

    navigate("/employees");
    
  }catch(err){
    setError(
      err.response?.data?.message || 
      err.message ||
      "Could not update employee"
    );
  }finally{
    setLoading(false);
  }

  };


  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl animate-fade-in">
      {/*Info */}
      <div className="card p-5 sm:p-6">
        <h3 className="font-medium mb-6 pb-4 border-b border-slate-100">Employee Info</h3>

        {error && <p className="text-red-900 mb-4">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-shadow-amber-50 text-slate-900">
      <div>
        <label className="block mb-2">First Name</label>
        <input required value={firstName} onChange={(e) => setFirstName(e.target.value)}/>
      </div>
      <div>
        <label className="block mb-2">Last Name</label>
        <input required value={lastName} onChange={(e) => setLastName(e.target.value)} />
      </div>
      <div>
        <label className="block mb-2">Email Id</label>
        <input type="email" required value={emailId} onChange={(e) => setEmailId(e.target.value)} />
      </div>
      <div>
        <label className="block mb-2">Position</label>
        <input required value={position} onChange={(e) => setPosition(e.target.value)} />
      </div>
      <div>
        <label className="block mb-2">Salary</label>
        <input type="number"  required min="0" step="0.01" value={salary} onChange={(e) => setSalary(e.target.value)} />
      </div>
      <div>
        <label className="block mb-2">Date of Joining</label>
        <input type="date" required value={joining} onChange={(e) => setJoining(e.target.value)}/>
      </div>
      <div>
        <label className="block mb-2">Department</label>
        <input required value={department} onChange={(e) => setDepartment(e.target.value)}/> 
      </div>
      <div>
        <label className="block mb-2">Photo</label>
        <ImageUpload onInput={setPicture} existingImage={savedPicture}/>
      </div>
      </div>
      <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">
        <button type="button" className="btn-secondary" onClick={()=> navigate(-1)}> {/*-1 will open the previouspage */}
          Cancel
      </button>
      <button type="submit" disabled={loading} className="btn-primary flex items-center justify-center">
          {loading && <Loader2Icon className="w-4 h-4 mr-2 animate-spin"/>}
          Update Employee
      </button>
      </div>
      </div>

    </form>
    
    
  );
};

export default EditEmployee