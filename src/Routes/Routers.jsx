import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Main from "../Layouts/Main";
import Home from "../Pages/Home/Home";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import FlightShedule from "../Pages/FlightShedule";
import UserInterface from "../Pages/UserInterface";
import Dashboard from "../Pages/Dashboard";
import UpdateTicket from "../Pages/UpdateTicket";
import PrivateRoute from "../Pages/PrivateRoute";
import AdminDash from "../Pages/AdminDash";
import AdminTicket from "../Pages/AdminTicket";
import AdminAdd from "../Pages/AdminAdd";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Main></Main>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "/login",
        element: <Login></Login>,
      },
      {
        path: "/register",
        element: <Register></Register>,
      },
      {
        path: "/user/:id",
        element: (
          <PrivateRoute>
            <UserInterface></UserInterface>
          </PrivateRoute>
        ),
        loader: ({ params }) =>
          fetch(`http://localhost:5000/search/${params.id}`),
      },
      {
        path: "/dash",
        element: (
          <PrivateRoute>
            <Dashboard></Dashboard>
          </PrivateRoute>
        ),
        loader: () => fetch("http://localhost:5000/ticket"),
      },
      {
        path: "/admin",
        element: (
          <PrivateRoute>
            <AdminDash></AdminDash>
          </PrivateRoute>
        ),
        loader: () => fetch("http://localhost:5000/search"),
      },
      {
        path: "/ticket",
        element: (
          <PrivateRoute>
            <AdminTicket></AdminTicket>
          </PrivateRoute>
        ),
        loader: () => fetch("http://localhost:5000/ticket"),
      },
      {
        path: "/add",
        element: (
          <PrivateRoute>
            <AdminAdd></AdminAdd>
          </PrivateRoute>
        ),
      },
      {
        path: "/update/:id",
        element: (
          <PrivateRoute>
            <UpdateTicket></UpdateTicket>
          </PrivateRoute>
        ),
        loader: ({ params }) =>
          fetch(`http://localhost:5000/ticket/${params.id}`),
      },
    ],
  },
]);
