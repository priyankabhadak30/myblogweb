import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import PrivateRoutes from './Routes/PrivateRoutes';
import Layout from './Layout/Layout';

import Home from './componts/Home';
import CreatePost from './componts/Createpost';
import Login from './componts/Login'; 
import PostDetail from './componts/PostDetail';

import './App.css';

function App() {
  const router = createBrowserRouter([
    {path: '/', element: (<PrivateRoutes><Layout /></PrivateRoutes>), children: [{
          index: true, element: <Home />, }, {path: 'postdata',element: <CreatePost />,},
          {path:'/post/:id',element:<PostDetail/>},],},
    {path: '/login',element: <Login /> }, ]);

  return <RouterProvider router={router} />;
}

export default App;
