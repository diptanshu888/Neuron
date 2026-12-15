import React, { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { api } from "../../api/axios";
import BuyButton from "../../components/user/BuyButton";
import AuthorButton from "../../components/user/AuthorButton";
import { AppContext } from "../../context/AppContext";
import PurchasedButton from "../../components/user/PurchasedButton";
import AdminButton from "../../components/admin/AdminButton";
import ReviewSection from "../../components/user/ReviewSection";
import toast from "react-hot-toast";

const NoteDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, loading } = useContext(AppContext);

  const [noteData, setNoteData] = useState(null);
  const [loadingStatus, setLoadingStatus] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(true);
  const [isPurchased, setIsPurchased] = useState(false);

  const statusColor = {
    PENDING: "bg-yellow-400 text-yellow-300",
    APPROVED: "bg-green-500 text-green-400",
    REJECTED: "bg-red-500 text-red-400",
  };

  const processingColor = {
    PENDING: "bg-yellow-400 text-yellow-300",
    PROCESSING: "bg-blue-400 text-green-300",
    COMPLETED: "bg-green-500 text-green-400",
    FAILED: "bg-red-500 text-red-400",
  }

  const status = {
    PENDING: "Pending for review",
    APPROVED: "Approved by the admin",
    REJECTED: "Rejected by the admin"
  }

  const processingStatusText = {
    PENDING: "Getting ready to process",
    PROCESSING: "PROCESSING",
    COMPLETED: "Processing completed successfully",
    FAILED: "Failed to process",
  }

  useEffect(() => {
    if (loading) return;
    const fetchNote = async () => {
      try {

        //fetching the notes
        const response = await api.get(`/notes/${id}`);
        const note = response.data.note;
        setNoteData(response.data.note);//this is asynchronous therefore using it to check note.authorId can give incorrect results because maybe it hasn't been set yet

        //checking if the user is the author of the note or not
        const author = user && user.id === note.authorId;

        setIsAuthorized(author);

        //cheking if he has purchased the note or not
        if (user && !author) {
          try {
            const resp = await api.get(`/purchase/status/${id}`);
            setIsPurchased(!!resp.data.purchase);
          } catch (err) {
            if (err.response?.status !== 401) {
              console.error(err);
            }
            setIsPurchased(false);
          }
        }

      } catch (err) {
        console.log(err);
        toast.error("Error while loading notes")
      }
      finally {
        setLoadingStatus(false);
      }
    };

    fetchNote();


  }, [id, user, loading]);

  if (!noteData) {
    if (loading || loadingStatus) {
      return (
        <div className="text-center py-24 text-gray-500 text-lg">
          Loading note...
        </div>
      );
    }
    else {
      return (
        <div className="text-center py-24 text-gray-400 text-9xl">
          No Such Page Exist
        </div>
      );
    }
  }


  return (
    <div className="min-h-screen px-8 md:px-36 py-20 bg-white">

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-8 text-gray-600 hover:text-black transition"
      >
        ← Back
      </button>

      <div className="flex flex-col lg:flex-row gap-16">

        {/* LEFT COLUMN */}
        <div className="lg:w-2/5">

          <div className="rounded-xl overflow-hidden border border-gray-200 shadow-lg">
            <img
              src={noteData.thumbnailUrl}
              alt={noteData.title}
              className="w-full object-cover"
            />
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:w-3/5">

          {/* Title */}
          <h1 className="text-4xl font-bold leading-tight">
            {noteData.title}
          </h1>

          {isAuthorized && (
            <>
              
              <div
                className={`mt-3 flex items-center gap-2 font-semibold ${processingColor[noteData.processingStatus].split(" ")[1]}`}
              >
                <div
                  className={`w-2.5 h-2.5 rounded-full ${processingColor[noteData.processingStatus].split(" ")[0]}`}
                ></div>
                <span>{processingStatusText[noteData.processingStatus]}</span>
              </div>


              
              <div
                className={`mt-3 flex items-center gap-2 font-semibold ${statusColor[noteData.status].split(" ")[1]}`}
              >
                <div
                  className={`w-2.5 h-2.5 rounded-full ${statusColor[noteData.status].split(" ")[0]}`}
                ></div>
                <span>{status[noteData.status]}</span>
              </div>


              {noteData.status === "REJECTED" && (
                <div className="mt-4 rounded-lg border border-red-300 bg-red-50 p-4">
                  <h3 className="font-semibold text-red-700">
                    Reason for Rejection
                  </h3>

                  <p className="mt-2 text-gray-700">
                    {noteData.reason}
                  </p>
                </div>
              )}
            </>
          )}

          {/* Author */}
          <div className="mt-4">
            <p className="text-gray-500 text-sm uppercase tracking-wide">
              Created by
            </p>

            <h2 className="text-xl font-semibold">
              {noteData.author.name}
            </h2>
          </div>

          {/* Price */}
          <div className="mt-8">

            <p className="text-gray-500 text-sm uppercase tracking-wide">
              Price
            </p>

            {
              Number(noteData.price) === 0 ? (
                <h2 className="text-3xl font-bold text-green-600">
                  Free
                </h2>
              ) : (
                <h2 className="text-3xl font-bold">
                  ₹{Number(noteData.price).toFixed(2)}
                </h2>
              )
            }

            <p className="text-gray-500 mt-2">
              {noteData.pageCount} Pages
            </p>

          </div>

          {/* About Author */}
          <div className="mt-10 ">

            <h3 className="text-2xl font-semibold">
              About the Author
            </h3>

            <p className="mt-3 text-gray-600 leading-7">
              {noteData.author.about || "No information available."}
            </p>

          </div>

          {/* Description */}
          <div className="mt-10">

            <h3 className="text-2xl font-semibold">
              Description
            </h3>

            <p className="mt-3 text-gray-600 leading-7">
              {noteData.description}
            </p>

          </div>


          {/* Topics Covered */}
          <div className="mt-8">
            <h3 className="text-2xl font-semibold">Topics Covered</h3>

            <div className="flex gap-2 mt-4 flex-wrap">
              {
                noteData.topics.map((topic, ind) => (
                  <span
                    key={topic}
                    className="bg-gray-200 px-3 py-1 rounded-full text-sm"
                  >
                    {topic}
                  </span>
                )

                )
              }
            </div>

          </div>



          {/* Buy Button */}
          <div className="mt-12">
            {
              user?.role === "ADMIN" ? (

                <AdminButton note={noteData} />

              )

                : isAuthorized ? (

                  <>
                    <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">
                      Analytics: {noteData._count?.purchasedBy || 0}{" "}
                      {noteData._count?.purchasedBy === 1 ? "Buyer" : "Buyers"}
                    </p>

                    <AuthorButton note={noteData} />
                  </>

                ) : isPurchased ? (

                  <PurchasedButton note={noteData} />

                ) : (

                  <BuyButton
                    user={user}
                    setIsPurchased={setIsPurchased}
                    note={noteData}
                  />

                )
            }

          </div>

          {/* {(isPurchased || isAuthorized) && (
            <ReviewSection
              noteId={noteData.id}
              isPurchased={isPurchased}
            />
          )} */}

          <ReviewSection
            noteId={noteData.id}
            isPurchased={isPurchased}
          />


        </div>

      </div>

    </div>
  );
};

export default NoteDetails;