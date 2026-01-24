import React, { useEffect, useState } from 'react'
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

function Employee() {
  const navigate = useNavigate();
  const [employee,setEmployee]=useState([])
  const getEmployee = async () => {
    try {
      const { data } = await api.get("/admin/employee");
      console.log(data);
      setEmployee(data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getEmployee();
  }, []);

  return (
    <div>
      Employee
      <button onClick={()=>navigate("/employee-create")}>
        Create Employee
      </button>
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

export default Employee
