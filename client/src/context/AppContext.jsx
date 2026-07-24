import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";


axios.defaults.withCredentials = true;

axios.defaults.baseURL =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";


export const AppContext = createContext();


export const AppContextProvider = ({ children }) => {

  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const [leads, setLeads] = useState([]);




  // Check logged in user

  const fetchUser = async()=>{

    try{

      const {data}=await axios.get(
        "/api/auth/profile"
      );


      if(data.success){

        setUser(data.user);

      }


    }catch(error){

      setUser(null);

    }

  };





  // Login

  const login = async(email,password)=>{


    try{


      const {data}=await axios.post(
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



    }catch(error){

      toast.error(
        error.response?.data?.message ||
        "Login failed"
      );

    }

  };






  // Get leads
const fetchLeads = async (search = "") => {

  try {

    const { data } = await axios.get(
      `/api/leads?search=${search}`
    );

    if (data.success) {
      setLeads(data.leads);
    }

  } catch (error) {
    console.log(error);
  }

};






  // Add Lead


  const addLead = async(leadData)=>{


    try{


      const {data}=await axios.post(
        "/api/leads",
        leadData
      );


      if(data.success){

        toast.success("Lead submitted");

        return true;

      }
      else{

        toast.error(data.message);

        return false;

      }



    }catch(error){

      toast.error("Failed to submit lead");

      return false;

    }


  };







  // Update status


  const updateLeadStatus = async(id,status)=>{


    try{


      const {data}=await axios.patch(

        `/api/leads/${id}`,

        {
          status
        }

      );


      if(data.success){

        fetchLeads();

        toast.success("Status updated");

      }


    }catch(error){

      toast.error("Update failed");

    }


  };






  useEffect(()=>{


    fetchUser();


  },[]);






  const value={


    axios,

    user,

    setUser,


    login,


    leads,

    setLeads,


    fetchLeads,


    addLead,


    updateLeadStatus,


    navigate


  };




  return (

    <AppContext.Provider value={value}>

      {children}

    </AppContext.Provider>

  );


};




export const useAppContext = ()=>useContext(AppContext);