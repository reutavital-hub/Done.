// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )

// import React from 'react'
// import ReactDOM from 'react-dom/client'
// import { createBrowserRouter, RouterProvider } from 'react-router-dom'
// import './index.css'

// // כאן מגדירים את הנתיבים (Routes) של האפליקציה
// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <App />,
//     // בהמשך תוסיפי כאן ילדים (children) לדפים הפנימיים
//   },
// ])

// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <RouterProvider router={router} />
//   </React.StrictMode>,
// )

import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import CreateTask from './pages/CreatTask.jsx'
import TaskBoard from './pages/TaskBoard.jsx'
import TaskCalendar from './pages/TaskCalendar.jsx'
import TaskSummary from './pages/TaskSummary.jsx'
import './index.css'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // האבא הגדול שמכיל את ההדר
    children: [
     { path: "", element: <CreateTask /> },     
     { path: "board", element: <TaskBoard /> },  
     { path: "calendar", element: <TaskCalendar /> },
     { path: "summary", element: <TaskSummary /> }
     ]
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)