



import React, { useEffect, useState } from "react";
import { FaBackward } from "react-icons/fa6";
import { Link , useNavigate , useParams} from "react-router-dom";
import axios from "axios"
import toast from "react-hot-toast";

const Update = () => {

    const users ={
        name: "",
        email: "" ,
        address: "",
    }
    const [ user , setUser] = useState(users);
    const navigate = useNavigate()
    const { id } = useParams()


    const inputHandler = (e) => {
        const { name , value } = e.target
        console.log(name , value)
        setUser({...user, [name]: value})
    }

    useEffect(() => {
         axios.get(`http://localhost:8000/api/user/${id}`)
         .then((Response) => {
            setUser(Response.data)
         })
         .catch((error) => {
            console.log(error)
         })
    }, [id])

    const submitForm = async(e) => {
        e.preventDefault();
        await axios
        .put(`http://localhost:8000/api/update/user/${id}` , user )
        .then((Response) => {
            // console.log("user created Successfully")
            toast.success(Response.data.message , { position : "top-right"})
            navigate("/")
        })
        .catch((error) => {
            console.log(error)
        })
    }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-200 to-blue-100 p-6">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-8 transition-transform transform hover:scale-[1.01]">
         <Link to={"/"} className=" w-fit flex justify-center items-center gap-2 bg-cyan-300 p-1 px-5 my-3 rounded-md">
            <FaBackward /> BACK
        </Link>
        <h1 className="text-3xl font-semibold text-center text-cyan-600 mb-6 uppercase">
          Update User
        </h1>

        <form className="space-y-5" onSubmit={submitForm}>
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Full Name
            </label>
            <input
              type="text"
              id="name"
              onChange={inputHandler}
              name="name"
              value={user.name}
              placeholder="Enter your name"
              autoComplete="off"
              className="w-full border border-gray-300 focus:border-cyan-500 focus:ring focus:ring-cyan-200 rounded-md px-3 py-2 outline-none transition"
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              onChange={inputHandler}
              name="email"
              value={user.email}
              placeholder="Enter your email"
              autoComplete="off"
              className="w-full border border-gray-300 focus:border-cyan-500 focus:ring focus:ring-cyan-200 rounded-md px-3 py-2 outline-none transition"
            />
          </div>

          {/* Address */}
          <div>
            <label
              htmlFor="address"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Address
            </label>
            <input
              type="text"
              id="address"
              name="address"
              value={user.address}
              onChange={inputHandler}
              placeholder="Enter your address"
              autoComplete="off"
              className="w-full border border-gray-300 focus:border-cyan-500 focus:ring focus:ring-cyan-200 rounded-md px-3 py-2 outline-none transition"
            />
          </div>


          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-2 rounded-lg shadow-md transition-all duration-200 hover:shadow-lg active:scale-[0.98]"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Update;
