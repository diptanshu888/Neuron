import React, { useState, useEffect, useContext } from 'react'
import {assets} from '../../assets/assets.js'
import { useNavigate } from 'react-router-dom';
import DropDown from './DropDown.jsx';
import { AppContext } from '../../context/AppContext.jsx';

const SearchBar = ({data,sort,showFilter}) => {
  const navigate=useNavigate();
  const [input,setInput]=useState(data?data:"");
  const [sortval,setSortval]=useState(sort?sort:"");

    const onSearch=(e)=>{
      e.preventDefault();
      if(!input.trim()){
        navigate('/notes/');
      }
      else navigate(`/notes/?search=${encodeURIComponent(input)}&sort=${encodeURIComponent(sortval)}`);//we use encode uri component bcoz it handles spaces in the url correctly like if we write Operating System it converts it to Operating%20System correctly 
    }

    useEffect(()=>{
      setInput(data||"");
      setSortval(sort||"")
    },[data,sort]);


  return (
    <>
      {showFilter?
      <div className='w-35 md:w-30 lg:w-44'>
        <DropDown sortval={sortval} input={input} setSortval={setSortval}></DropDown>
      </div>
      :
      ""}
      <form onSubmit={onSearch} className='max-w-xl w-4/5  md:14 h-12 flex items-center bg-white border border-gray-500/20 rounded'>
        <img src={assets.search_icon} alt="search_icon" className='md:w-auto w-10 px-3' />
        <input onChange={e=>setInput(e.target.value)} value={input} type="text" placeholder='Search for topics' className='w-full flex-1 h-full outline-none text-gray-500/800' />
        <button type='submit' className='bg-slate-900 rounded text-gray-200 px-1 md:px-5 md:py-3 lg:px-10  lg:py-3 py-2'>Search</button>
      </form>
    </>
  )
}

export default SearchBar