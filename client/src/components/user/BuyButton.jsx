import React from 'react'
import { api } from '../../api/axios'
import { useState } from 'react'
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const BuyButton = ({ note, setIsPurchased, user }) => {
  const [buyStatus, setBuyStatus] = useState(false);
  const navigate = useNavigate();

  const handlePurchase = async () => {
    if (!user) {
      navigate("/user/login");
      toast.error("Login to buy notes");
      return ;
    }
    setBuyStatus(true);
    try {
      const { data } = await api.post(`/payment/create-order/${note.id}`);

      if (data.purchase) {
        setIsPurchased(true);
        toast.success("Note purchased successfully");
        navigate(`/note/${note.id}`);
        return;
      }


      const options = {
        key: import.meta.env.VITE_RAZORPAY_API_KEY_ID,
        amount: data.order.amount,
        currency: data.order.currency,
        name: "Student Notes Marketplace",
        description: note.title,
        order_id: data.order.id,
        handler: async function (response) {
          const verify = await api.post("/payment/verify", {
            noteId: note.id,
            ...response,
          })

          if (verify.data.success) {
            setIsPurchased(true);
            toast.success("Note purchased sucessfully");
            navigate(`/note/${note.id}`);
          }
        },

        theme: {
          color: "#000000"
        },
      };
      const razorpay = new window.Razorpay(options);
      razorpay.open();

    }
    catch (err) {
      console.error(err.response);
      if (err.response.status === 500) toast.error("Internal Server Error");

      else toast.error(err.response.data.message);
    }
    finally {
      setBuyStatus(false);
    }

  }
  return (
    <>
      {
        !buyStatus ?
          <button
            className="w-full bg-black text-white py-4 rounded-lg text-lg font-semibold hover:bg-gray-800 transition"
            onClick={handlePurchase}
          >
            Buy Now
          </button>
          :
          <button
            disabled
            className="w-full bg-black text-white py-4 rounded-lg text-lg font-semibold hover:bg-gray-800 transition"
          >
            Purchase in progress...
          </button>
      }
    </>
  )
}

export default BuyButton