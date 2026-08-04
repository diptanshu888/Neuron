import React from 'react'
import { NavLink } from 'react-router-dom'

const MyNotesCard = ({ note }) => {

  const statusColor = {
    PENDING: "bg-yellow-400 text-yellow-300",
    APPROVED: "bg-green-500 text-green-400",
    REJECTED: "bg-red-500 text-red-400",
  };

  return (
    <div className='border border-gray-500 overflow-hidden rounded-lg bg-gray-700 flex flex-col h-full'>
      {/* <img className='w-full h-48 overflow-hidden border-b-2 border-gray-700' src={note.thumbnailUrl} alt="image" /> */}
      <div className='p-3 text-left flex-1'>
        <h3 className='text-base text-white font-semibold line-clamp-2'>{note.title}</h3>
        
        <div className={`m-2 flex items-center gap-2 font-semibold ${statusColor[note.status].split(" ")[1]}`}>
          <div className={`w-2.5 h-2.5 rounded-full ${statusColor[note.status].split(" ")[0]}`}></div>
          <span>{note.status}</span>
        </div>

        <div className='flex items-center space-x-2 mt-5'>
          {/* <p>{note.rating.toFixed(1)}</p>
          <div className='flex'>
            {[...Array(5)].map((_,i)=>(<img key={i} src={i<Math.floor(note.rating)?assets.star:assets.star_blank} alt='' className='w-3.5 h-3.5'/>))}
          </div>
          <p className='text-gray-500'>{note.totalRatings}</p> */}

          <div className='flex items-center text-xs text-slate-400 font-medium bg-slate-50 px-2.5 py-1 rounded-md w-max'>
            <span>{note.pageCount} pages</span>
          </div>
        </div>
        <p className='text-base font-semibold text-white mt-3'>&#8377;{Number(note.price).toFixed(2)}</p>
      </div>
      {/* <div className='flex gap-2 p-3'>
        <NavLink className='bg-white text-black font-semibold px-2 rounded border-black shadow-xl hover:bg-gray-500'>Edit</NavLink>
        <button className='bg-red-300 text-red-800 font-semibold px-2 rounded hover:bg-red-600'>Delete</button>
        
      </div> */}
      <NavLink to={`/note/${note.id}`} className="m-3 text-center bg-white text-black font-semibold px-2 rounded border-black shadow-xl hover:bg-gray-500">View Details</NavLink >
    </div>
  )
}

export default MyNotesCard