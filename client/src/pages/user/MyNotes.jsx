import React, { useEffect, useState } from 'react'
import { api } from '../../api/axios'
import toast from 'react-hot-toast';
import MyNotesCard from '../../components/user/MyNotesCard';
import DropDownAuthor from '../../components/user/DropDownAuthor';

const MyNotes = () => {
    const [myNotes, setMyNotes] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [status,setStatus]=useState("");
    useEffect(() => {
        const fetchMyNotes = async () => {
            try {
                const response = await api.get("/notes/my/",{
                    params:{
                        status:status,
                    },
                });
                console.log(response.data.notes);
                setMyNotes(response.data.notes);
            }
            catch (err) {
                console.log(err);

                if (err.response) {
                    toast.error(
                        err.response.status === 500
                            ? "Internal Server Error"
                            : err.response.data.message
                    );
                } else {
                    toast.error("Network error");
                }
            }
            finally {
                setIsLoading(false);
            }
        }
        fetchMyNotes();
    }, [status])

    if (isLoading) return (
        <p className='text-center text-gray-400 text-4xl'>Loading...</p>
    )


    return (
        <>
            <h1 className='text-center text-gray-500'>Note: Purchased notes can neither be edited nor be deleted</h1>
            <div className='relative md:px-36 px-8 pt-20 text-left'>
                <div className='flex md:flex-row flex-col items-start gap-6 w-full justify-between '>
                    <h1 className='text-4xl font-semibold text-gray-800'>My Notes</h1>
                    <div>
                        <DropDownAuthor status={status} setStatus={setStatus}/>
                    </div>
                </div>
                {
                    myNotes.length > 0 ?
                        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 my-16 gap-3 px-2 md:p-0'>
                            {myNotes.map((note, index) => <MyNotesCard key={note.id} note={note} />)}
                        </div>
                        :
                        <div className='min-h-screen flex items-center justify-center'>
                            <h1 className='text-5xl text-bold text-gray-400'>No notes to display</h1>
                        </div>
                }
            </div>
        </>
    )
}

export default MyNotes