import { useCallback, useState } from "react"


const ViewEmployeeDetails = () => {
  const[employees, setEmployees] = useState(null) //storing one meployee obj after it is loaded
  const[loading, setLoading] = useState(true) //tracking the request staus
  const [error, setError] = useState(""); //store a request err msg
  const isUser = true;

  //getting the employee data
  const fetchViewemployee = useCallback(async() => {
    setViewemployee()
  })
  return (
    <div>ViewEmployeeDetails</div>
  )
}

export default ViewEmployeeDetails