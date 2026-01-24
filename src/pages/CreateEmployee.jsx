
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

function CreateEmployee() {
  const [employee,setEmployee]=useState({
    name:"",
    age:0,
    mobileNumber:"",
    email:"",
    salary:0.00,
    joiningDate:"",
    designation:"",
    empStatus:"ACTIVE",
    username:"",
    password: "",
    role:"EMPLOYEE"
  })
  const navigate = useNavigate();

const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const AddEmployee=async()=>{
try {
  await api.post("/admin/employee",employee)
  navigate("/Employee-details");
} catch (error) {
  console.log(error);
  alert("Error in Creating Employee.");
}

  }
  return (
    <div>

      <h1>CREATE NEW EMPLOYEE</h1>
     <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="age" type="number" placeholder="Age" onChange={handleChange}required />
      <input name="mobileNumber" placeholder="Mobile Number" onChange={handleChange}required />
      <input name="email" placeholder="Email" onChange={handleChange}required />
      <input name="salary" type="number" placeholder="Salary" onChange={handleChange}required />
      <input name="joiningDate" type="date" placeholder="Joining Date" onChange={handleChange}required />
      <input name="designation" placeholder="Designation" onChange={handleChange}required />
      {/* <input name="empStatus" placeholder="Employee Status" onChange={handleChange} /> */}
      <select name="empStatus" onChange={handleChange}required>
        <option value="ACTIVE">Active</option>
         <option value="INACTIVE">Inactive</option>
      </select>
      <input name="username" placeholder="Username" onChange={handleChange}required />
      <input name="password" type="password" placeholder="Password" onChange={handleChange}required />
      <select name="role" onChange={handleChange}required>
        <option value="HR">Hr</option>
         <option value="EMPLOYEE">Employee</option>
         <option value="MANAGER">Manager</option>
         <option value="ADMIN">Admin</option>
      </select>
      <button onClick={AddEmployee}>Create Employee</button>
    </div>
  )
}

export default CreateEmployee
