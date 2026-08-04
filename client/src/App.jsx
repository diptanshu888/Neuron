import { useEffect, useState } from 'react'
import './index.css'
import axios from 'axios'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/user/Home'
import NoteList from './pages/user/NoteList'
import NoteDetails from './pages/user/NoteDetails'
import MyPurchases from './pages/user/MyPurchases'
import CreateNote from './pages/user/CreateNote'
import Navbar from './components/user/Navbar'
import { Outlet } from 'react-router-dom'
import Login from './pages/user/Login'
import Signup from './pages/user/Signup'
import { Toaster } from "react-hot-toast";
import MyNotes from './pages/user/MyNotes'
import EditNote from './pages/user/EditNote'
import AddBankDetails from './pages/user/AddBankDetails'
import AdminProtectedRoute from './pages/admin/AdminProtectedRoute'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminLayout from './pages/admin/AdminLayout'
import PendingReviews from './pages/admin/PendingReviews'
import PendingPayments from './pages/admin/PendingPayments'
import ApprovedNotes from './pages/admin/ApprovedNotes'
import RejectedNotes from './pages/admin/RejectedNotes'
import Profile from './pages/user/Profile'
import AllReviews from './pages/user/AllReviews'
import PDFViewer from './pages/user/PDFViewer'
import Footers from './components/user/Footers'
import AboutUs from './pages/user/AboutUs'
import ContactUs from './pages/user/ContactUs'
import Privacy from './pages/user/Privacy'
import Terms from './pages/user/Terms'
import NotFound from './pages/user/NotFound'


const Layout = () => {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footers/>
    </>
  )
}

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />
        },
        {
          path: "/note/new",
          element: <CreateNote />
        },
        {
          path: "/notes/",
          element: <NoteList />
        },
        {
          path: "/note/edit/:id",
          element: <EditNote />
        },
        {
          path: "/note/:id",
          element: <NoteDetails />
        },
        {
          path: "/my-purchases",
          element: <MyPurchases />
        },
        {
          path: "/my-notes",
          element: <MyNotes />
        },
        {
          path: "/user/login",
          element: <Login />
        },
        {
          path: "/user/signup",
          element: <Signup />
        },
        {
          path: "/user/add-bank-details",
          element: <AddBankDetails />
        },
        {
          path: "/user/profile",
          element: <Profile />
        },
        {
          path:"/notes/:noteId/reviews",
          element:<AllReviews/>
        },
        {
          path:"/notes/:noteId/view",
          element:<PDFViewer/>
        },
        {
          path:"/about-us",
          element:<AboutUs/>
        },
        {
          path:"/contact-us",
          element:<ContactUs/>
        },
        {
          path:"/privacy",
          element:<Privacy/>
        },
        {
          path:"/terms",
          element:<Terms/>
        },
        {
          path:"*",
          element:<NotFound/>
        }
      ]
    },
    {
      path: "/admin",
      element: <AdminProtectedRoute />,
      children: [
        {
          element: <AdminLayout />,
          children: [
            {
              index: true,
              element: <AdminDashboard />
            },
            {
              path: "reviews/pending",
              element: <PendingReviews />
            },
            {
              path: "notes/approved",
              element: <ApprovedNotes />
            },
            {
              path: "notes/rejected",
              element: <RejectedNotes />
            },
            {
              path: "payments/pending",
              element: <PendingPayments />
            }
          ]
        }
      ]
    }
  ]
)

function App() {
  return (

    <div className='text-default min-h-screen bg-white  mx-auto px-4'>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
        }}
      />
      <RouterProvider router={router} />
    </div>
  )
}

export default App






















// function App() {
//   const [jokes, setJokes] = useState([])

//   useEffect(()=>{
//     axios.get('/api/jokes')
//     .then((response)=>{
//       setJokes(response.data);
//     })
//     .catch(err=>console.log(err))
//   },[])

//   return (
//     <>
//       <h1>Full Stack</h1>
//       <p>Jokes: {jokes.length}</p>

//       {
//         jokes.map((joke,index)=>(
//           <h3>{joke}</h3>
//         ))
//       }
//     </>
//   )
// }


