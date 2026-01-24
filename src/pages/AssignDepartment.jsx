import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

function AssignDepartment() {
  const [Id,setId]=useState({
    departmentId:0,
    employeeId:0
  })
  const navigate = useNavigate();

const handleChange = (e) => {
    const { name, value} = e.target;
    setId(prev => ({
      ...prev,
      [name]:value
    }));
  };

  const AssignDepartment=async()=>{
try {
  await api.post(`/admin/department/assign/${Id.departmentId}/${Id.employeeId}`);
  navigate("/Employee");
} catch (error) {
  console.log(error);
  alert("Error in Assigning Department.");
}

  }
  return (
    <div>
      <input name="departmentId"type="number" placeholder="Enter the Department ID" onChange={handleChange} />
      <input name="employeeId" type="number" placeholder="Enter ID of Employee" onChange={handleChange} />
      <button onClick={AssignDepartment}>Assign</button>
    </div>
  )
}

export default AssignDepartment
