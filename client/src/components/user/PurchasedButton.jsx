import React, { useState } from 'react'
import { api } from '../../api/axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
const PurchasedButton = ({note}) => {
    const navigate=useNavigate();
    const [status,setStatus]=useState(false);
    const handleClick=async (e)=>{
        e.preventDefault();
        // setStatus(true);
        // try{
        //     const response=await api.get(`/notes/view/${note.id}`);
        //     console.log(response);
        //     setStatus(false);
        //     window.open(response.data.signedUrl, "_blank");
        // }
        // catch(err){
        //     if(err.status===500)toast.error("Internal Server Error");
        //     else toast.error(err.response.data.message);
        //     console.log(err.response);
        // }

        navigate(`/notes/${note.id}/view`);
    }
  return (
    <>
        {
            status?
            <button disabled className="w-full bg-black text-white py-3 rounded-lg text-lg font-semibold hover:bg-gray-800 transition">
                Opening PDF.....
            </button>
            :
            <button onClick={handleClick} className="w-full bg-black text-white py-3 rounded-lg text-lg font-semibold hover:bg-gray-800 transition">
                View PDF
            </button>
        }
    </>
  )
}

export default PurchasedButton