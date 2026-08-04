import React, { useContext } from 'react'
import SearchBar from '../../components/user/SearchBar'
import { useNavigate, useSearchParams } from 'react-router-dom'
import NoteCard from '../../components/user/NoteCard'
import { assets } from '../../assets/assets'
import { useState } from 'react'
import { useEffect } from 'react'
import { api } from '../../api/axios'
import { AppContext } from '../../context/AppContext'

const NoteList = () => {



  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const search = searchParams.get('search') || "";
  const sort = searchParams.get('sort') || "";
  console.log(search);
  console.log(sort);

  const [allNotes, setAllNotes] = useState([]);

  useEffect(() => {
    const fetchAllNotes = async () => {
      try {
        const response = await api.get("/notes", {
          params: {
            search,
            sort,
          }
        });
        console.log(response.data);
        setAllNotes(response.data.notes);
      }
      catch (err) {
        console.error(err);
      }
    }

    fetchAllNotes();
  }, [search, sort])



  return (
    <>
      <div className='relative md:px-36 px-8 pt-20 text-left'>
        <div className='flex md:flex-row flex-col items-start gap-6 w-full justify-between '>
          <h1 className='text-4xl font-semibold text-gray-800'>Notes</h1>
          <div className='flex md:flex-row flex-col gap-2 justify-end w-full '>
            <SearchBar data={search} sort={sort} showFilter={true} />
          </div>
        </div>
        {
          search && <div className='inline-flex items-center gap-4 px-4 py-2 border mt-8 mb-8 text-gray-600'>
              <p>{search}</p>
              <img src={assets.cross_icon} alt="" className='cursor-pointer' onClick={() =>
                navigate('/notes')
              } />
          </div>
        }
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 my-16 gap-3 px-2 md:p-0'>
          {allNotes.map((note, index) => <NoteCard key={index} note={note} />)}
        </div>
      </div>
    </>
  )
}

export default NoteList