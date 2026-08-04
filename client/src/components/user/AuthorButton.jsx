import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useLocation } from 'react-router-dom';
import { api } from '../../api/axios';
import toast from 'react-hot-toast';

const AuthorButton = ({note}) => {
    const navigate=useNavigate();
    const location=useLocation();

    const [status,setStatus]=useState(false);//to check the delete status of note

    const handleEdit=(e)=>{
        e.preventDefault();
        navigate(`/note/edit/${note.id}`,{
            state:{
                from:location.pathname,
            }
        })
    }

    const handleDelete=async (e)=>{
        e.preventDefault();
        setStatus(true);//deleting the note

        try{
            const reponse=await api.delete(`/notes/delete/${note.id}`);

            const from=location.state?.from || "/";

            navigate(from);
            toast.success(reponse.data.message);
            
        }
        catch(err){
            if(err.response.status===500)toast.error("Internal Server Error");
            else toast.error(err.response.data.message);
            console.log(err.response);
        }
        finally{
            setStatus(false);
        }

    }

  return (
    <>
        <button onClick={handleEdit} className="w-full bg-black text-white py-3 rounded-lg text-lg font-semibold hover:bg-gray-800 transition">
            Edit Note
        </button>

        {
            !status?
            <button onClick={handleDelete} className='w-full mt-4 bg-red-300 text-red-800 py-3 rounded-lg font-semibold hover:bg-red-600 transition'>Delete Note</button>
            :
            <button disabled className='w-full mt-4 bg-red-300 text-red-800 py-3 rounded-lg font-semibold hover:bg-red-600 transition'>Deleting</button>
        }
    </>
  )
}

export default AuthorButton