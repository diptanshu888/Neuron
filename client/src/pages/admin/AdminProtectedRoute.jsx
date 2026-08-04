import React, { useContext } from 'react'
import { AppContext } from '../../context/AppContext'
import { Navigate, Outlet, replace } from 'react-router-dom';

const AdminProtectedRoute = () => {
  const {user,loading}=useContext(AppContext);
  if(loading) return <div className='text-center text-gray-500'>Loading....</div>
  if(!user) return <Navigate to="/user/login" replace />;//replace replaces the whole route in the history (it is a prop of Navigate)
  if(user.role!=='ADMIN') return <Navigate to="/" replace/>
  return <Outlet/>
}

export default AdminProtectedRoute