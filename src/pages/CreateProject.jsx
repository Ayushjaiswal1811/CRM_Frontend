import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

function CreateProject() {
  const[project,setProject]=useState({
    projName:"",
    description:"",
    startedAt:"",
    endDate:"",
    status:""
  })
  const navigate = useNavigate();

const handleChange = (e) => {
    const { name, value } = e.target;
    setProject(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const AddProject=async()=>{
try {
  await api.post("/manager/project/",project)
  navigate("/Employee");
} catch (error) {
  console.log(error);
  alert("Error in Creating Project.");
}
}
  return (
    <div>
      <input name="projName" placeholder="Name of Project" onChange={handleChange} />
      <input name="description" placeholder="Description of Project" onChange={handleChange} />
      <input name="startedAt" type="date" placeholder="Mobile Number" onChange={handleChange} />
      <input name="endDate"type="date" placeholder="Email" onChange={handleChange} />
      <input name="status" placeholder="Status" onChange={handleChange} />
      <button onClick={AddProject}>Create</button>
    </div>
  )
}

export default CreateProject
