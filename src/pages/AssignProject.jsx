import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

function AssignProject() {
   const [Id,setId]=useState({
    projectId:0,
    employeeId:0,
    isManager:false
  })
  const navigate = useNavigate();

const handleChange = (e) => {
    const { name, value, type } = e.target;
    setId(prev => ({
      ...prev,
      [name]:
        type === "radio"
          ? value === "true"
          : Number(value)
    }));
  };

  const AssignProject=async()=>{
try {
  await api.post(`/manager/project/${Id.projectId}/${Id.employeeId}`,
        {
          params: {
            isManager: Id.isManager
          }
        });
  navigate("/Employee");
} catch (error) {
  console.log(error);
  alert("Error in Assigning Project.");
}

  }
  return (
    <div>
      <input name="projectId"type="number" placeholder="Enter the Project ID" onChange={handleChange} />
      <input name="employeeId" type="number" placeholder="Enter ID of Employee" onChange={handleChange} />
      {/* <input type="radio" name="isManager" value="true" onChange={handleChange}/>Manager
      <input type="radio" name="isManager" value="false"onChange={handleChange} />Employee */}
      <select name="isManager">
        <option value="true">Manager</option>
        <option value="false">Employee</option>
      </select>
      <button onClick={AssignProject}>Assign</button>
    </div>
  )
}

export default AssignProject
