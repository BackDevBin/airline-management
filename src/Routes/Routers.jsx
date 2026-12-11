import { createBrowserRouter } from "react-router-dom";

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
import FightUpdate from "../Pages/FightUpdate";
import ErrorPage from "../Pages/ErrorPage";
import DashboardLayout from "../Layouts/DashboardLayout";

export const router = createBrowserRouter([
  // Navbar and Footer Layout
  {
    path: "/",
    element: <Main />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "user/:id",
        element: (
          <PrivateRoute>
            <UserInterface />
          </PrivateRoute>
        ),
        loader: ({ params }) =>
          fetch(`http://localhost:5000/search/${params.id}`),
      },
    ],
  },

  // Without Navbar and Footer Layout
  {
    path: "/",
    element: <DashboardLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "dash",
        element: (
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        ),
        loader: () => fetch("http://localhost:5000/ticket"),
      },
      {
        path: "admin",
        element: (
          <PrivateRoute>
            <AdminDash />
          </PrivateRoute>
        ),
        loader: () => fetch("http://localhost:5000/search"),
      },
      {
        path: "flight-update/:id",
        element: (
          <PrivateRoute>
            <FightUpdate />
          </PrivateRoute>
        ),
        loader: ({ params }) =>
          fetch(`http://localhost:5000/search/${params.id}`),
      },
      {
        path: "ticket",
        element: (
          <PrivateRoute>
            <AdminTicket />
          </PrivateRoute>
        ),
        loader: () => fetch("http://localhost:5000/ticket"),
      },
      {
        path: "add",
        element: (
          <PrivateRoute>
            <AdminAdd />
          </PrivateRoute>
        ),
      },
      {
        path: "update/:id",
        element: (
          <PrivateRoute>
            <UpdateTicket />
          </PrivateRoute>
        ),
        loader: ({ params }) =>
          fetch(`http://localhost:5000/ticket/${params.id}`),
      },
      {
        path: "*",
        element: <ErrorPage />,
      },
    ],
  },
]);
