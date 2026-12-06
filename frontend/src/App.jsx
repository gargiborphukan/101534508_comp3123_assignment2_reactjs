import {Navigate, Route, Routes} from "react-router-dom";

import Layout from "./pages/Layout";
import Login from "./pages/Login";
import LoginForm from "./components/LoginForm"
import Signup from "./pages/Signup";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";
import ViewEmployeeDetails from "./pages/ViewEmployeeDetails";
import Employees from "./pages/Employees";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";



const App = () => {
  return (
     
    <Routes>
       <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={ <Login/> }/> {/**adding the path and elements to route with self closing tag */}
      <Route path="/login/user" element={ <LoginForm role="user" title="User Portal" subtitle="Sign In To Manage Employee Details" /> }/> 
      <Route path="/login/employee" element={ <LoginForm role="employee" title="Employee Portal" subtitle="Sign In To Access Your Account"/>} />

      
      <Route element={<Layout/>}> 
      <Route element={<ProtectedRoute/>}>
       <Route path="/signup" element={<Signup/>}/>
      <Route path="/employees" element={<Employees/>}/>
      <Route path="/employees/add" element={<AddEmployee/>}/>
      <Route path="/employees/edit/:id" element={<EditEmployee/>}/>
      <Route path="/employees/:id" element={<ViewEmployeeDetails/>}/>
      
      </Route>
      </Route>
      <Route path="*" element={<NotFound/>}/>
      
      
    </Routes>
    
  );
};

export default App;