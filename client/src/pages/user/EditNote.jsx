import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { NavLink, useNavigate, useLocation, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { api } from "../../api/axios";
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

const EditNote = () => {

  const { id } = useParams();

  const navigate = useNavigate();
  const location = useLocation();
  const { user, setUser, loading } = useContext(AppContext);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [file, setFile] = useState(null);
  const [topic, setTopic] = useState("");
  const [topics, setTopics] = useState([]);
  const [contentType, setContentType] = useState("");
  const [educationLevel, setEducationLevel] = useState("");
  const [university, setUniversity] = useState("");
  const [degree, setDegree] = useState("");
  const [semester, setSemester] = useState("");
  const [board, setBoard] = useState("");
  const [schoolClass, setSchoolClass] = useState("");
  const [creativeType, setCreativeType] = useState("");
  const [skill, setSkill] = useState("");
  const [error, setError] = useState({});
  const [uploadStatus, setUploadStatus] = useState(true);

  //states for authorization and loading status check
  const [isAuthorized, setIsAuthorized] = useState(true);
  const [isloading, setIsLoading] = useState(true);

  useEffect(() => {
    if (loading) return;

    const fetchDetails = async () => {
      try {
        const response = await api.get(`/notes/${id}`);
        const note = response.data.note;

        if (!user || user.id !== note.authorId) {
          setIsAuthorized(false);
          return;
        }

        setTitle(note.title);
        setDescription(note.description);
        setTopics(note.topics);
        setPrice(note.price);
        setContentType(note.contentType || "");
        setEducationLevel(note.educationLevel || "");
        setUniversity(note.university || "");
        setDegree(note.degree || "");
        setSemester(note.semester || "");
        setBoard(note.board || "");
        setSchoolClass(note.schoolClass || "");
        setCreativeType(note.creativeType || "");
        setSkill(note.skill || "");

      } catch (err) {
        setIsAuthorized(false);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetails();

  }, [loading, user, id]);

  if (isloading) {
    return (
      <p className="text-gray-500 text-xl text-center">Loading....</p>
    )
  }

  if (!isAuthorized) {
    return (
      <p className="text-gray-500 text-5xl text-center">403 Forbidden</p>
    )
  }

  const clearError = (field) => {//for clearing the error messages
    setError((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const resetContentFields = () => {
    setEducationLevel("");
    setUniversity("");
    setDegree("");
    setSemester("");
    setBoard("");
    setSchoolClass("");
    setCreativeType("");
    setSkill("");
    clearError("educationLevel");
    clearError("university");
    clearError("degree");
    clearError("semester");
    clearError("board");
    clearError("schoolClass");
    clearError("creativeType");
    clearError("skill");
  };

  const handleContentTypeChange = (value) => {
    setContentType(value);
    resetContentFields();
    clearError("contentType");
  };

  const handleEducationLevelChange = (value) => {
    setEducationLevel(value);
    setUniversity("");
    setDegree("");
    setSemester("");
    setBoard("");
    setSchoolClass("");
    clearError("educationLevel");
    clearError("university");
    clearError("degree");
    clearError("semester");
    clearError("board");
    clearError("schoolClass");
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
    if (file && file.type !== 'application/pdf') newError.file = "Please select a pdf file";
    if (topics.length === 0) newError.topics = "Please select atleast one topic covered in the pdf"

    if (!contentType) {
      newError.contentType = "Please select a content type";
    }

    if (contentType === "ACADEMIC" && !educationLevel) {
      newError.educationLevel = "Please select an education level";
    }

    if (contentType === "ACADEMIC" && educationLevel === "UNIVERSITY") {
      if (!university.trim()) newError.university = "University is required";
      if (!degree.trim()) newError.degree = "Degree is required";
      if (!semester) newError.semester = "Semester is required";
      if (semester && (Number(semester) < 1 || Number(semester) > 8)) {
        newError.semester = "Semester must be between 1 and 8";
      }
    }

    if (contentType === "ACADEMIC" && educationLevel === "SCHOOL") {
      if (!board.trim()) newError.board = "Board is required";
      if (!schoolClass) newError.schoolClass = "School class is required";
      if (schoolClass && (Number(schoolClass) < 1 || Number(schoolClass) > 12)) {
        newError.schoolClass = "School class must be between 1 and 12";
      }
    }

    if (contentType === "CREATIVE" && !creativeType) {
      newError.creativeType = "Please select a creative type";
    }

    if (contentType === "SKILL" && !skill) {
      newError.skill = "Please select a skill";
    }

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
    if (file) {
      formData.append("noteFile", file);
    }
    formData.append("topics", JSON.stringify(topics));
    formData.append("contentType", contentType);

    if (contentType === "ACADEMIC") {
      formData.append("educationLevel", educationLevel);
      if (educationLevel === "UNIVERSITY") {
        formData.append("university", university.trim());
        formData.append("degree", degree.trim());
        formData.append("semester", Number(semester));
      }
      if (educationLevel === "SCHOOL") {
        formData.append("board", board.trim());
        formData.append("schoolClass", Number(schoolClass));
      }
    }

    if (contentType === "CREATIVE") {
      formData.append("creativeType", creativeType);
    }

    if (contentType === "SKILL") {
      formData.append("skill", skill);
    }
    setUploadStatus(false);

    try {
      const response = await api.patch(`/notes/update/${id}`, formData);
      toast.success("Note updated");
      let form = location.state?.form || "/";
      navigate(form);
    }
    catch (err) {
      if(err.response.status===500){
        toast.error("Internal Server Error");
      }
      else{
        toast.error(err.response.data.message);
      }
      console.log(err.response)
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
              Edit Notes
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
              PDF File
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

          {/* Content Type */}
          <div className="mb-5">
            <label
              htmlFor="contentType"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Content Type
            </label>
            <select
              id="contentType"
              value={contentType}
              onChange={(e) =>
                handleContentTypeChange(e.target.value)
              }
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black cursor-pointer"
            >
              <option value="">Select Content Type</option>
              <option value="ACADEMIC">Academic</option>
              <option value="CREATIVE">Creative</option>
              <option value="SKILL">Skill</option>
            </select>
            {error.contentType && (
              <p className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                {error.contentType}
              </p>
            )}
          </div>

          {contentType === "ACADEMIC" && (
            <>
              <div className="mb-5">
                <label
                  htmlFor="educationLevel"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Education Level
                </label>
                <select
                  id="educationLevel"
                  value={educationLevel}
                  onChange={(e) => handleEducationLevelChange(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black cursor-pointer"
                >
                  <option value="">Select Education Level</option>
                  <option value="UNIVERSITY">University</option>
                  <option value="SCHOOL">School</option>
                </select>
                {error.educationLevel && (
                  <p className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                    {error.educationLevel}
                  </p>
                )}
              </div>

              {educationLevel === "UNIVERSITY" && (
                <>
                  <div className="mb-5">
                    <label htmlFor="university" className="block text-sm font-semibold text-gray-700 mb-2">
                      University
                    </label>
                    <input
                      type="text"
                      id="university"
                      value={university}
                      onChange={(e) => {
                        setUniversity(e.target.value);
                        clearError("university");
                      }}
                      placeholder="Enter university name"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black"
                    />
                    {error.university && (
                      <p className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                        {error.university}
                      </p>
                    )}
                  </div>

                  <div className="mb-5">
                    <label htmlFor="degree" className="block text-sm font-semibold text-gray-700 mb-2">
                      Degree
                    </label>
                    <input
                      type="text"
                      id="degree"
                      value={degree}
                      onChange={(e) => {
                        setDegree(e.target.value);
                        clearError("degree");
                      }}
                      placeholder="Enter degree"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black"
                    />
                    {error.degree && (
                      <p className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                        {error.degree}
                      </p>
                    )}
                  </div>

                  <div className="mb-5">
                    <label htmlFor="semester" className="block text-sm font-semibold text-gray-700 mb-2">
                      Semester
                    </label>
                    <select
                      id="semester"
                      value={semester}
                      onChange={(e) => {
                        setSemester(e.target.value);
                        clearError("semester");
                      }}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black cursor-pointer"
                    >
                      <option value="">Select Semester</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                      <option value="5">5</option>
                      <option value="6">6</option>
                      <option value="7">7</option>
                      <option value="8">8</option>
                    </select>
                    {error.semester && (
                      <p className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                        {error.semester}
                      </p>
                    )}
                  </div>
                </>
              )}

              {educationLevel === "SCHOOL" && (
                <>
                  <div className="mb-5">
                    <label htmlFor="board" className="block text-sm font-semibold text-gray-700 mb-2">
                      Board
                    </label>
                    <input
                      type="text"
                      id="board"
                      value={board}
                      onChange={(e) => {
                        setBoard(e.target.value);
                        clearError("board");
                      }}
                      placeholder="Enter board name"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black"
                    />
                    {error.board && (
                      <p className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                        {error.board}
                      </p>
                    )}
                  </div>

                  <div className="mb-5">
                    <label
                      htmlFor="schoolClass"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Class
                    </label>
                    <select
                      id="schoolClass"
                      value={schoolClass}
                      onChange={(e) => {
                        setSchoolClass(e.target.value);
                        clearError("schoolClass");
                      }}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black cursor-pointer"
                    >
                      <option value="">Select Class</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                      <option value="5">5</option>
                      <option value="6">6</option>
                      <option value="7">7</option>
                      <option value="8">8</option>
                      <option value="9">9</option>
                      <option value="10">10</option>
                      <option value="11">11</option>
                      <option value="12">12</option>
                    </select>
                    {error.schoolClass && (
                      <p className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                        {error.schoolClass}
                      </p>
                    )}
                  </div>
                </>
              )}
            </>
          )}

          {contentType === "CREATIVE" && (
            <div className="mb-5">
              <label htmlFor="creativeType" className="block text-sm font-semibold text-gray-700 mb-2">
                Creative Type
              </label>
              <select
                id="creativeType"
                value={creativeType}
                onChange={(e) => {
                  setCreativeType(e.target.value);
                  clearError("creativeType");
                }}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black cursor-pointer"
              >
                <option value="">Select Creative Type</option>
                <option value="POEM">Poem</option>
                <option value="PROSE">Prose</option>
                <option value="EBOOK">Ebook</option>
                <option value="OTHERS">Others</option>
              </select>
              {error.creativeType && (
                <p className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                  {error.creativeType}
                </p>
              )}
            </div>
          )}

          {contentType === "SKILL" && (
            <div className="mb-5">
              <label htmlFor="skill" className="block text-sm font-semibold text-gray-700 mb-2">
                Skill
              </label>
              <select
                id="skill"
                value={skill}
                onChange={(e) => {
                  setSkill(e.target.value);
                  clearError("skill");
                }}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black cursor-pointer"
              >
                <option value="">Select Skill</option>
                <option value="PROGRAMMING">Programming</option>
                <option value="DESIGN">Design</option>
                <option value="BUSINESS">Business</option>
                <option value="LIFE_SKILLS">Life Skills</option>
                <option value="LANGUAGE">Language</option>
                <option value="PERSONALITY_DEVELOPMENT">Personality Development</option>
                <option value="MUSIC">Music</option>
                <option value="PHOTOGRAPHY">Photography</option>
                <option value="OTHERS">Others</option>
              </select>
              {error.skill && (
                <p className="mt-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                  {error.skill}
                </p>
              )}
            </div>
          )}

          {/* Add Topics */}
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Add Topics
          </label>

          <div>
            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                value={topic}
                onChange={(e) => {
                  setTopic(e.target.value);
                  clearError("topic");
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
                  onClick={() => {
                    handleRemove(index);
                  }}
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
                  Update
                </button>
              )
              :
              (
                <button
                  type="submit"
                  disabled
                  className="w-full bg-black text-white rounded-lg py-3 font-semibold hover:bg-gray-800 transition"
                >
                  Updating....
                </button>
              )
          }


        </div>
      </form>
    </div>
  )
}

export default EditNote