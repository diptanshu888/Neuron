import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { api } from "../../api/axios";
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

const CreateNote = () => {

  const navigate = useNavigate();
  const location = useLocation();
  const { user,setUser,loading } = useContext(AppContext);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [file, setFile] = useState(null);
  const [topic, setTopic] = useState("");
  const [topics, setTopics] = useState([]);
  const [error, setError] = useState({});
  const [uploadStatus, setUploadStatus] = useState(true);

  useEffect(()=>{
    if(loading)return;
    if(!user){
      toast("Login before Uploading")
      navigate("/user/login",{
        state:{
          from:location.pathname,
        }
      })
      return;
    }
    else{
      if(!user.bankStatus){
        toast("Add Banking Details before uploading note")
        navigate("/user/add-bank-details",{
          state:{
            from:location.pathname,
          }
        })
        return;
      }
    }
  },[user,loading,location,navigate]);

  if (loading) return null;

  if (user && !user.bankStatus) {
    return null;
  }

  const clearError = (field) => {//for clearing the error messages
    setError((prev) => ({//prev stores the current state value
      ...prev,//the spread operators destructres the entire object so we dont need to write the rest of the fields and only need to write the property that is to be updated
      [field]: "",
    }));
  };


  //to handle the addition of a topic
  const handleTopic = () => {
    if (topic.trim() === '') {
      setError((prev) => ({
        ...prev,
        topic: "Topic cannot be empty",
      }));
      return;
    }
    setTopics([...topics, topic.trim()]);
    setTopic("");
    console.log(topics)

  }

  //to handle the removal of new topic
  const handleRemove = (ind) => {
    setTopics(topics.filter((_, i) => i !== ind));
    console.log(topics)

  }


  //to handle the submission of the form
  const handleSubmission = async (e) => {
    e.preventDefault();

    let newError = {};

    // Title
    if (title.trim().length < 3) {
      newError.title = "Title must be at least 3 characters.";
    }
    if (title.trim().length > 20) {
      newError.title = "Title must be short";
    }

    //Description

    if (description.trim().length < 10) {
      newError.description = "Description must be atleast 10 characters";
    }
    if (description.trim().length > 100) {
      newError.description = "Description too long";
    }



    // price
    if (Number(price) > 500) {
      newError.price = "Price must be below 500";
    }

    //validating file
    if (!file) {
      newError.file = "Please upload a pdf file";
    }
    if (file && file.type !== 'application/pdf') newError.file = "Please select a pdf file";
    if (topics.length === 0) newError.topics = "Please select atleast one topic covered in the pdf"


    if (Object.keys(newError).length > 0) {//Object.keys returns all the keys of the key-value pair in form of an array
      setError(newError);
      return;
    }


    const notes = {
      title,
      description,
      price,
      noteFile: file,
      topics,
    }

    console.log(notes);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("price", Number(price));
    formData.append("noteFile", file);
    formData.append("topics", JSON.stringify(topics));
    setUploadStatus(false);

    try {
      const response = await api.post("/notes/", formData);
      toast.success("Note uploaded");
      let from=location.state?.from||"/";
      navigate(from);
    }
    catch (err) {
      console.log(err.response)
      toast.error(err.response.data.message);
    }
    finally {
      setUploadStatus(true);
    }



  };


  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50/50 px-4 py-10">
      <form onSubmit={handleSubmission} className="w-full max-w-md">
        <div className="bg-white border border-gray-200 rounded-2xl shadow-lg p-8">

          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Upload Notes
            </h1>

            <p className="text-gray-500 mt-2 text-sm">
              Sharing is Caring
            </p>
          </div>

          {/* Username */}
          <div className="mb-5">
            <label
              htmlFor="title"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Title
            </label>

            <input
              id="title"
              type="text"
              // required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                clearError("title");
              }}
              autoComplete="title"
              placeholder="Enter the title for your notes"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black"
            />

            {error.title && (
              <p className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                {error.title}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="mb-5">
            <label
              htmlFor="description"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Description
            </label>

            <textarea
              id="description"
              type="text"
              // required
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                clearError("description");
              }}
              autoComplete="description"
              placeholder="Enter description of your notes"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black"
            />
            {error.description && (
              <p className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                {error.description}
              </p>
            )}
          </div>

          {/* price */}
          <div className="mb-6">
            <label
              htmlFor="price"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Price
            </label>

            <input
              id="price"
              type="number"
              // required
              value={price}
              onChange={(e) => {
                setPrice(e.target.value);
                clearError("price");
              }}
              placeholder="Enter your price of your notes"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black"
            />
            {error.price && (
              <p className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                {error.price}
              </p>
            )}
          </div>

          <div className="mb-6">
            <label
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              PDF File (max. 4mb)
            </label>

            <input
              type="file"
              accept=".pdf"
              onChange={(e) => {
                setFile(e.target.files[0]);
                clearError("file");
              }}
              className="w-full border border-gray-300 rounded-lg p-3"
            />

            {error.file && (
              <p className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                {error.file}
              </p>
            )}
          </div>

          {/* Add Topics */}
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Add Topics
          </label>

          <div >
            <div className="flex flex-wrap  gap-2">
              <input
                type="text"
                value={topic}
                onChange={(e) => {
                  setTopic(e.target.value);
                  clearError("topic")
                  clearError("topics");
                }}
                placeholder="Add a topic"
                className="flex-1 min-w-0 border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black"
              />



              <button
                type="button"
                onClick={handleTopic}
                className="bg-black text-white px-4 rounded-lg"
              >
                Add
              </button>
            </div>
            {error.topic && (
              <p className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                {error.topic}
              </p>
            )}
          </div>


          {/* Show the topics */}
          <div className="mt-3 flex flex-wrap gap-2">
            {topics.map((item, index) => (
              <div
                key={index}
                className="bg-gray-200 rounded-full px-3 py-1 flex items-center gap-2"
              >
                <span>{item}</span>

                <button
                  onClick={() => { handleRemove(index) }}
                  type="button">
                  ✕
                </button>
              </div>
            ))}
          </div>
          {error.topics && (
            <p className="mt-2 mb-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
              {error.topics}
            </p>
          )}


          {/* Signup Button */}
          {
            uploadStatus ?
              (
                <button
                  type="submit"
                  className="w-full bg-black text-white rounded-lg py-3 font-semibold hover:bg-gray-800 transition"
                >
                  Upload
                </button>
              )
              :
              (
                <button
                  type="submit"
                  disabled
                  className="w-full bg-black text-white rounded-lg py-3 font-semibold hover:bg-gray-800 transition"
                >
                  Uploading....
                </button>
              )
          }


        </div>
      </form>
    </div>
  )
}

export default CreateNote