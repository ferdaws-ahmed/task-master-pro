

import { createBrowserRouter } from "react-router";

import App from "../App";
import Home from "../pages/Home";
import AllTask from "../pages/AllTask";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App></App>,
    children: [
      {
        path: '/',
        element: <Home></Home>
      },
      {
        path: '/all-task',
        element: <AllTask></AllTask>
      }
    ]
  },
]);




export default router;