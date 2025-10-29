import React from 'react'
import User from './getUser/User'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import AddUser from './addUser/AddUser'
import Update from './updateUser/Update'

const App = () => {

  const route = createBrowserRouter([
   {
     path:"/",
     element:<User />
   } ,
   {
    path:"/add",
    element:<AddUser/>
   },
   {
    path:"/update/:id",
    element:<Update />
   }
  ])
  return (
    <div>
     <RouterProvider router={route}></RouterProvider>
    </div>
  )
}

export default App