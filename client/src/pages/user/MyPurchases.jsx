import React, { useEffect, useState } from 'react'
import { api } from '../../api/axios'
import toast from 'react-hot-toast';
import NoteCard from '../../components/user/NoteCard';

const MyPurchases = () => {
  const [myPurchases, setMyPurchases] = useState([]);
  const [isLoading,setIsLoading]=useState(true);
  useEffect(() => {
    const fetchMyPurchases = async () => {
      setIsLoading(true);
      try {
        const response = await api.get("/purchase/my-purchases");
        setMyPurchases(response.data.purchases);
      }
      catch (err) {
        console.error(err.response);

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
        finally{
          setIsLoading(false);
        }
    }
    fetchMyPurchases();
  }, [])

  if(isLoading)return(
        <p className='text-center text-gray-400 text-4xl'>Loading...</p>
    )

  return (
    <>
      <div className='relative md:px-36 px-8 pt-20 text-left'>
        <div className='flex md:flex-row flex-col items-start gap-6 w-full justify-between '>
          <h1 className='text-4xl font-semibold text-gray-800'>My Purchases</h1>
        </div>
        {
          myPurchases.length > 0 ?
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 my-16 gap-3 px-2 md:p-0'>
              {myPurchases.map((purchase, index) => <NoteCard key={purchase.note.id} note={purchase.note} />)}
            </div>
            :
            <div className='min-h-screen flex items-center justify-center'>
              <h1 className='text-5xl text-bold text-gray-400'>No Purchases to display</h1>
            </div>
        }
      </div>
    </>
  )
}

export default MyPurchases