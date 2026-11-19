import {Route, Routes} from "react-router-dom";

import Layout from "./pages/Layout.jsx";
import Login from "./pages/Login.jsx";
import LoginForm from "./components/LoginForm.jsx"
import Signup from "./pages/Signup.jsx";
import AddEmployee from "./pages/AddEmployee.jsx";
import EditEmployee from "./pages/EditEmployee.jsx";
import ViewEmployeeDetails from "./pages/ViewEmployeeDetails.jsx";
import EmployeeListWithSearch from "./pages/EmployeeListWithSearch.jsx";
import NotFound from "./pages/NotFound.jsx"



const App = () => {
  return (
     
    <Routes>
        
      <Route path="/login" element={ <Login/> }/> {/**adding the path and elements to route with self closing tag */}
      <Route path="/login/user" element={ <LoginForm role="user" title="User Portal" subtitle="Sign In To Manage Employee Details" /> }/> 
      <Route path="/login/employee" element={ <LoginForm role="employee" title="Employee Portal" subtitle="Sign In To Access Your Account"/>} />

      
      <Route  element={<Layout/>}> 
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/addemployee" element={<AddEmployee/>}/>
      <Route path="/editemployee" element={<EditEmployee/>}/>
      <Route path="/viewemployeedetails" element={<ViewEmployeeDetails/>}/>
      <Route path="/employeelist" element={<EmployeeListWithSearch/>}/>
      </Route>
      <Route path="*" element={<NotFound/>}/>
      
      
    </Routes>
        /**Adding fragmnets instead of div */
       
    
  )
}

export default App;