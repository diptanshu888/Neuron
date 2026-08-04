import React from 'react'
import { Rating } from "react-simple-star-rating";
import { NavLink } from 'react-router-dom'

const NoteCard = ({ note, creator }) => {
  return (
    <NavLink to={`/note/${note.id}`} onClick={() => scrollTo(0, 0)} className='border border-gray-500 pb-6 overflow-hidden rounded-lg  bg-slate-500'>
      <img className='w-full h-48 overflow-hidden border-b-2 border-gray-700' src={note.thumbnailUrl} alt="image" />
      <div className='p-3 text-left'>
        <h3 className='text-base text-white font-semibold'>{note.title}</h3>
        <p className='text-white'>By:{note.author.name}</p>
        <div className='flex items-center space-x-4 text-white'>

          <div className="flex items-center gap-2">
            <Rating
              readonly
              initialValue={note.averageRating || 0}
              allowFraction
              SVGstyle={{ display: "inline-block" }}
              size={12}
            />

            {/* <span className="text-sm text-gray-600">
              ({note.totalRatings})
            </span> */}
          </div>

          <div className='flex items-center text-xs text-slate-400 font-medium bg-slate-50 px-2.5 py-1 rounded-md w-max'>
            <span>{note.pageCount} pages</span>
          </div>
        </div>
        <p className='text-base font-semibold text-white '>&#8377;{Number(note.price).toFixed(2)}</p>
      </div>
    </NavLink>
  )
}

export default NoteCard