import React from 'react'
import { Navigate } from 'react-router-dom';

export default function PrivateRoutes({children}) {
     const login = JSON.parse(localStorage.getItem('loggedinUser'));
 
   
      
  if (!login) {
    return <Navigate to="/login" />;
  }

  return children;
 
}

