import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAppContext } from "../context/AppContext";


const Login = () => {

  const navigate = useNavigate();

  const { axios, setUser } = useAppContext();


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleLogin = async (e) => {

    e.preventDefault();


    try {

      const { data } = await axios.post(
        "/api/auth/login",
        {
          email,
          password
        }
      );


      if(data.success){

        setUser(data.user);

        toast.success("Login successful");

        navigate("/admin");

      }
      else{

        toast.error(data.message);

      }


    } catch(error){

      toast.error(
        error.response?.data?.message ||
        "Login failed"
      );

    }

  };


  return (

    <div className="min-h-[70vh] flex items-center justify-center">

      <div className="w-full max-w-md border rounded-xl p-8 shadow">


        <h1 className="text-3xl font-bold text-center mb-6">
          Admin Login
        </h1>


        <form 
          onSubmit={handleLogin}
          className="space-y-4"
        >


          <input

            type="email"

            placeholder="Email"

            value={email}

            onChange={(e)=>setEmail(e.target.value)}

            className="w-full border p-3 rounded-lg outline-none"

            required

          />


          <input

            type="password"

            placeholder="Password"

            value={password}

            onChange={(e)=>setPassword(e.target.value)}

            className="w-full border p-3 rounded-lg outline-none"

            required

          />


          <button

            type="submit"

            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"

          >

            Login

          </button>


        </form>


      </div>

    </div>

  );

};


export default Login;