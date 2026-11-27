import { useCallback, useState,  useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from 'axios';
import { useNavigate } from "react-router-dom";

 const EditEmployee = ({initialData, onSuccess, onCancel}) => {

  const navigate = useNavigate()
  const [loading, setLoading] = useSatte(false)
  const isEditMode = !!initialData
  const handleSubmit = async (e) => {
      e.preventDefault()
  }


  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl animate-fade-in">
      {/*Info */}
      <div className="card p-5 sm:p-6">
        <h3 className="font-medium mb-6 pb-4 border-b border-slate-100">Employee Info</h3>
      <div className="grig grid-cols-1 sm:grid-cols-2 gap-5 text-shadow-amber-50 text-slate-900">
      <div>
        <label className="block mb-2">First Name</label>
        <input name="firstName" required defaultValue={initialData?.first_name} />
      </div>
      <div>
        <label className="block mb-2">Last Name</label>
        <input name="lastName" required defaultValue={initialData?.last_name} />
      </div>
      <div>
        <label className="block mb-2">Email Id</label>
        <input name="emailId" required defaultValue={initialData?.emailId} />
      </div>
      <div>
        <label className="block mb-2">Position</label>
        <input name="position" required defaultValue={initialData?.position} />
      </div>
      <div>
        <label className="block mb-2">Salary</label>
        <input type="number" name="salary" required min="0" step="0.01" defaultValue={initialData?.salary || 0} />
      </div>
      <div>
        <label className="block mb-2">Date of Joining</label>
        <input type="date" name="joining" required defaultValue={initialData?.joining?
           new Date(initialData.joinDate).toISOString().split("T")[0]: ""} /> {/**USED AI TO FIX */}
      </div>
      <div>
        <label className="block mb-2">Department</label>
        <input name="department" required defaultValue={initialData?.department || ""} />
      </div>
      <div>
        <label className="block mb-2">Photo</label>
        <input name="photo" required defaultValue={initialData?.photo} />
      </div>
      </div>
      <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">
        <button type="button" className="btn-secondary" onClick={()=>(onCancel ? onCancel() : navigate(-1))}> {/*-1 will open the previouspage */}
          Cancel
      </button>
      <button type="submit" disabled={loading} className="btn-primary flex items-center justify-center">
          {loading && <Loader2Icon className="w-4 h-4 mr-2 animate-spin"/>}
          {isEditMode ? "Update Employee" : "Create Employee"}
      </button>
      </div>
      </div>

    </form>
    
    
  )
}

export default EditEmployee