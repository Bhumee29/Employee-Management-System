import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'


const EmployeeDetail = () => {
    const [employee, setEmployee] = useState([])
    const navigate = useNavigate()
    useEffect(() => {
        const employeeId = localStorage.getItem('valid')
        if(employeeId) {
            axios.get('http://localhost:3000/employee/detail/' + employeeId)
            .then(result => {
                setEmployee(result.data)
            })
            .catch(err => console.log(err))
        }
    }, [])
  return (
    <div className='px-5 mt-3'>
        <div className='d-flex justify-content-center'>
            <h3>My Profile</h3>
        </div>
        <div className='d-flex justify-content-center flex-column align-items-center mt-3'>
            <img src={`http://localhost:3000/Images/`+employee.image} className='emp_det_image'/>
            <div className='d-flex align-items-center flex-column mt-5'>
                <h3>Name: {employee.name}</h3>
                <h3>Email: {employee.email}</h3>
                <h3>Salary: ₹{employee.salary}</h3>
            </div>
        </div>
    </div>
  )
}

export default EmployeeDetail