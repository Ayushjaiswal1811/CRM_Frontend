import { useState } from 'react'

import './App.css'
import Login from './pages/Login'
import { Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import CreateEmployee from './pages/CreateEmployee'
import Employee from './pages/Employee'
import CreateProject from './pages/CreateProject'
import CreateDepartments from './pages/CreateDepartments'
import AssignDepartment from './pages/AssignDepartment'
import AssignProject from './pages/AssignProject'
import EmployeeByManagerId from './pages/EmployeeByManagerId'

function App() {
 
  return (
    <>
      <Routes>
        <Route path='/' element={<Login/>} />
        <Route path='/employee-create' element={
          <ProtectedRoute>
            <CreateEmployee />
          </ProtectedRoute>
        }/>
        <Route path='/employee-details' element={
          <ProtectedRoute>
            <Employee />
          </ProtectedRoute>
        }/>
        <Route path='/team-employees' element={
          <ProtectedRoute>
            <EmployeeByManagerId />
          </ProtectedRoute>
        }/>
        <Route path='/create-project/' element={
          <ProtectedRoute>
            <CreateProject />
          </ProtectedRoute>
        }/>
        <Route path='/assign-project' element={
          <ProtectedRoute>
            <AssignProject />
          </ProtectedRoute>
        }/>
        <Route path='/create-departments' element={
          <ProtectedRoute>
            <CreateDepartments />
          </ProtectedRoute>
        }/>
        <Route path='/assign-departments' element={
          <ProtectedRoute>
            <AssignDepartment />
          </ProtectedRoute>
        }/>
      </Routes>
    </>
  )
}

export default App
