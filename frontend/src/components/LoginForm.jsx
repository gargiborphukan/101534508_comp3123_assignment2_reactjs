import LoginPage from "./LoginPage" //reuses the welcome page
import {Link, useNavigate} from "react-router-dom"; //link back to the portal selection page
import { ArrowLeftIcon, Loader2Icon } from "lucide-react"; 
import { useState } from "react"; //stroing form values and track visibility
import  axios  from "axios";
import {API_URL} from "../config"; //importing the backend url



//both poratls use this form.ech route supplies its own tittle and subtitle
//mouting this file in app.jsx
//storing the username,email and password
const Loginform = ({ title, subtitle}) => {  
  const [identifier, setIdentifier] = useState(""); //USED AI TO FIX -had email.setemail
  const [password, setPassword] = useState("");

  //starting with a password gidden
  const [showpassword, setShowPassword] = useState(false);

  //navigation after successful goin.imported useNavigation
  const navigate = useNavigate();

  //reserving a validation for any error.empty string showinf nothing
  const [error, setError] = useState("");



  //Axios login request
  //get reguest
  const handleSubmit = async (e) => {
    e.preventDefault(); //stopping the form from reloading the page
    setError("");

    try{
      const response = await axios.post(
        `${API_URL}/api/v1/user/login`,
        {
          identifier, password
          },
       
      );
      console.log(response.data.message);

      if(response.data.success && response.data.token){ //login successful nav to employees details
        //saving the returned token before opening the employee page
        sessionStorage.setItem("token", response.data.token);  
        
        navigate('/employees');
        }  
    } catch(err){
    
    setError(
      err.response?.data?.message ||
      err.message || 
      "Login failed. Please try again"
    );
    }  
  };
  //validation of the fields ans sending the credential to express API
  //showing an error if login faisl.nav only after backend confirms si]uccess
  

  return (
    <div className="flex min-h-screen flex-col md:flex-row"> {/**left panel shared welcome context */}
      <LoginPage/>

      {/**Rigth panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-white">
          <div className="w-full max-w-md animate-fade-in text-center">

            <Link 
            to="/login" 
            className="mb-8 inline-flex items-center gap-2 text-slate-400 
                hover:text-slate-700 text-sm transition-colors">
                <ArrowLeftIcon size={16} aria-hidden="true" /> {/*USED AI TO FIX */}
                Back to Portal
            </Link>

            {/*router providign the heading and subtitle for the slected portal */}
              <div className="mb-8">
              <h1 className="text-2xl sm:text-3xl font-medium text-zinc-800">
                {title}
                </h1>
              <p className="text-slate-500 text-sm sm:text-base mt-2">
                {subtitle}
                </p>
              </div>

          {error &&(
            <p role="alert" className="mb-4 text-sm text-red-700"> {/**USED AI TO FIX */}
              {error}
              </p>  

          )}

          {/*submit goes though handlesubmit */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label 
              htmlFor="identifier" /*USED AI TO FIX*/

              className="block text-sm font-medium text-slate-700 mb-2"
              > 
              User or Email 
              </label>
              <input 
              id="identifier" /*USED AI TO FIX*/
              type="text" 
              autoComplete="username"  /*USED AI TO FIX*/
              value={identifier}   /*USED AI TO FIX*/
              onChange={(e) => setIdentifier(e.target.value)} /*USED AI TO FIX*/
              required 
              className="w-full rounded-lg border border-slate-300 px-4 py-2 text-left"/*USED AI TO FIX*/
              placeholder="Username or Email Address" /*USED AI TO FIX*/
              />
            </div>

            
              <div>
                <label 
                htmlFor="password" /*USED AI TO FIX*/
                className="block text-sm font-medium text-slate-700 mb-2"
                >Password
                </label>
                <input 
                id="password" /*USED AI TO FIX*/
                type={showpassword ? 'text' : 'password'} 
                autoComplete="current-password" /*USED AI TO FIX*/
                onChange={(e) => setPassword(e.target.value)} 
                required 
                className ="w-full rounded-lg border border-slate-300 px-4 py-2 text-left" 
                placeholder="....."
                />

                <button 
                type="button" 
                onClick={()=> setShowPassword(!showpassword)}
                className="mt-2 text-sm text-indigo-700 hover:underline"  
                 >
                  {showpassword ? "Hide password" : "Show Password"} {/*USED AI TO FIX*/}

               </button>   
              </div>
              {/*submitting the ofrm */}
               <button 
               type="submit"
               className="w-full rounded-lg bg-indigo-700 
               px-4 py-2 font-medium text-white hover:bg-indigo-800"> {/*USED AI TO FIX */}
            
              Sign In

            </button>
           
          
          </form>
          </div>
      </div>
      
    </div> 
  );
};

export default Loginform;