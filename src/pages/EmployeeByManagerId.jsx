import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

function EmployeeByManagerId() {
  const navigate = useNavigate();
  const [employee,setEmployee]=useState([])
  const [managerId,setManagerId] =useState(0);

  const handlechange=(e)=>{
      setManagerId(Number(e.target.value));
  }
  const getEmployee = async () => {
    try {
      const { data } = await api.get(`/manager/employee/${managerId}`);
      setEmployee(data);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <h1>Find Employees By Manager Id</h1>
      <input type="number" placeholder='Enter Manager Id'name='managerId' onChange={handlechange} required/>
      <button onClick={()=>getEmployee(managerId)}>find</button>
       <ul>
        {employee.map(emp => (
          <li key={emp.empId}>
           {emp.empId} — {emp.name} — {emp.age} — {emp.designation} — {emp.empStatus} — {emp.email} — {emp.mobileNumber} — {emp.salary} — {emp.departmentId} — {emp.managerId} — {emp.joiningDate}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default EmployeeByManagerId
