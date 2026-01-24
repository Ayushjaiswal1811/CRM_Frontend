import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

function CreateDepartments() {
  const [departments,setDepartments]=useState({
    deptname:"",
    description:""
  })
  const navigate = useNavigate();

const handleChange = (e) => {
    const { name, value } = e.target;
    setDepartments(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const CreateDepartment=async()=>{
try {
  await api.post("/admin/departments",departments)
  navigate("/Employee");
} catch (error) {
  console.log(error);
  alert("Error in Creating Department.");
}

  }
  return (
    <div>
      <input name="deptName" placeholder="Name of Department" onChange={handleChange} />
      <input name="description" placeholder="Description of Department" onChange={handleChange} />
      <button onClick={CreateDepartment}>Create</button>
    </div>
  )
}

export default CreateDepartments
