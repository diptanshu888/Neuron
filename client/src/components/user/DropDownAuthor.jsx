import React from 'react'

const DropDownAuthor = ({status,setStatus}) => {
  return (
    <>
        <select
        onChange={(e)=>{
            setStatus(e.target.value);
        }}
        name="dropdown" id="dropdown" 
        className="w-full h-12 px-4 bg-white border border-gray-500/20 rounded outline-none text-gray-700 text-sm cursor-pointer tracking-wide shadow-sm transition-all focus:border-gray-400">
            <option value="">filter</option>
            <option value="PENDING">Pending</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
        </select> 
    </>
  )
}

export default DropDownAuthor