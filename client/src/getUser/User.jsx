import React, { useEffect, useState } from "react";
import { FaUser } from "react-icons/fa";
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import axios from "axios"
import { Link } from "react-router-dom";
import toast from "react-hot-toast";


const User = () => {

  const [ users , setUsers ] = useState([])
  useEffect(() => {
    const fetchData = async () => {
      try {
       const response =  await axios.get("http://localhost:8000/api/users")
        setUsers(response.data)
      } catch (error) {
        console.log("Error While fetching Data.")
      }
    };
    fetchData()
  },[])

  const deleteUser = async(userId) => {
    await axios.delete(`http://localhost:8000/api/delete/user/${userId}`)
    .then((response) =>{
      setUsers((prevUser) => prevUser.filter((user) => user._id !== userId))
       toast.success(response.data.message , {position : "top-left"})
    })
   
    .catch((error) => {
      console.log(error)
    });
  }

  return (
    <div className="p-8 bg-gray-100 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-5xl bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-gray-700 mb-6 text-center">User List</h2>

        <Link to={"/add"} className=" p-3 w-fit rounded-xl m-2 uppercase hover:cursor-pointer font-bold bg-blue-500 text-white flex justify-center items-center gap-3">Add Uesrs <FaUser /></Link>



      {users.length === 0? (
        <div>
          <h1>NO DATA TO DISPLAY</h1>
          <p>PLEASE ADD A NEW USERS</p>
        </div>
      ):(
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-green-900 text-white">
              <th className="p-3 text-center rounded-tl-xl">S.NO</th>
              <th className="p-3 text-center">NAME</th>
              <th className="p-3 text-center">EMAIL</th>
              <th className="p-3 text-center">ADDRESS</th>
              <th className="p-3 text-center rounded-tr-xl">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => {
              return(
                       <tr className="border-b hover:bg-gray-50 transition">
              <td className="p-3 text-center">{index+1}</td>
              <td className="p-3 text-center">{user.name}</td>
              <td className="p-3 text-center">{user.email}</td>
              <td className="p-3 text-center">{user.address}</td>
              <td className="p-3 text-center flex items-center justify-center">
                <Link to={`/update/`+user._id} className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded-lg mr-2 flex justify-center items-center gap-2">
                  Update <FaRegEdit />
                </Link>
                <button onClick={() => deleteUser(user._id)} className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-lg flex justify-center items-center gap-2">
                  Delete <MdDelete />
                </button>
              </td>
            </tr>
              )
            })}
           
          </tbody>
        </table>
      )}

        
      </div>
    </div>
  );
};

export default User;
