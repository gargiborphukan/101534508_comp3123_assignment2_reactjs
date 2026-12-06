import {Navigate, Outlet} from "react-router-dom";

const ProtectedRoute = () => {
    const token = sessionStorage.getItem("token"); // Retrieve the token from session storage
    return token ? <Outlet /> : <Navigate to="/login" replace />; // If token exists, render the child routes, otherwise redirect to login
};
export default ProtectedRoute;