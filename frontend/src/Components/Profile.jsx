import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Profile = () => {
  const [admin, setAdmin] = useState({})

  useEffect(() => {
    axios.get('http://localhost:3000/auth/admin_records')
    .then(result => {
      if (result.data.Status) {
        setAdmin(result.data.Result[0])
      } else {
        alert(result.data.Error)
      }
    })
    .catch(err => console.log(err))
  }, [])

  return (
    <div className='d-flex justify-content-center align-items-center mt-3'>
      <div className='p-3 rounded w-50 border'>
        <h3 className='text-center'>Admin Profile</h3>
        <div className='mb-3'>
          <label><strong>Email:</strong></label>
          <p>{admin.email}</p>
        </div>
        <div className='mb-3'>
          <label><strong>Password:</strong></label>
          <p>{admin.password}</p>
        </div>
      </div>
    </div>
  )
}

export default Profile
