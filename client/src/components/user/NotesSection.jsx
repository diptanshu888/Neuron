import React from 'react'
import { NavLink } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import NoteCard from './NoteCard';
import { api } from '../../api/axios';
import { useState } from 'react';
import { useEffect } from 'react';
import toast from 'react-hot-toast';

const NotesSection = () => {
 const [allNotes,setAllNotes]=useState([]);

 useEffect(()=>{
  const fetchAllNotes=async ()=>{
    try{
      const response=await api.get("/notes");
      console.log(response.data);
      setAllNotes(response.data.notes);
    }
    catch(err){
      console.log(err);
      toast.error("Failed to load notes");
    }
  }

  fetchAllNotes();
 },[]);

 
  return (
    <div className='py-16 md:px-40 px-8'>
      <h2 className='text-3xl font-medium text-gray-800'>Teach Yourself</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 my-10">
        {allNotes.slice(0,4).map((note,index)=><NoteCard key={note.id} note={note}/>)}
      </div>

      <NavLink to={'/notes'} className='text-gray-500 border border-gray-500/30 px-10 py-3 rounded'>
        Show More
      </NavLink>
    </div>
  )
}

export default NotesSection