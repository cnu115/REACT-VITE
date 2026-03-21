import { createBrowserRouter } from "react-router-dom";
import Home from "./Home";
import BNavMenu from "./nav/BNavMenu";
import UserList from "./users/UserList";
import Login from "./auth/login";
import ProtectedRoute from "./context/ProtectedRoute";
import Register from "./auth/register";

// Define your routes as an array of RouteObject
const router = createBrowserRouter([
  {
    path: '/',
    element: <BNavMenu />, // Use an element that renders an <Outlet /> for children
    children: [
      {
        index: true, element: <ProtectedRoute>
          <Home />
        </ProtectedRoute>
      }, // Index route for '/'
      {
        path: 'users', element: <ProtectedRoute>
          <UserList />
        </ProtectedRoute>
      }, // Dynamic parameter route
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
    ],
  },
  // Add other top-level routes as needed
]);

export default router;