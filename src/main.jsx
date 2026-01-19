import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import App from './App.jsx';
import Home from './components/Home';
import Games from './components/Games';
import GameDetails from './components/GameDetails';
import ErrorPage from './components/ErrorPage';
import Login from './components/Login.jsx';
import Register from './components/Register.jsx';
import AuthProvider from './provider/AuthProvider.jsx';
import Profile from './components/Profile.jsx';
import PrivateRoute from './provider/PrivateRoute.jsx';
import UpdateProfile from './components/UpdateProfile.jsx';
import ForgotPassword from './components/ForgotPassword.jsx';


const router = createBrowserRouter([

{
    path: '/',
    element: <App/>,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        loader: () => fetch('/data.json'),
        element: <Home />,
      },
      {
        path: '/games',
        loader: () => fetch('/data.json'),
        element: <Games/>,
      },
      {
        path: '/games/:id',
        loader: async ({ params }) => {
          const res = await fetch('/data.json');
          const data = await res.json();
          const app = data.find((a) => a.id === parseInt(params.id));
          return app || null;
        },
        element: <PrivateRoute>
          <GameDetails />
        </PrivateRoute>,
      },
      {
        path: '/login',
        element: <Login/>,
      },
      {
        path: '/register',
        element: <Register/>,
      },
      {
        path: '/profile',
        element: <Profile/>,
      },
      {
        path: '/update-profile',
        element: <UpdateProfile />,
      },
      {
       path: "/forgot-password",
       element: <ForgotPassword />,
      },
      
    ],
  },
  {
    path: '*',
    element: <ErrorPage />,
  },


])




createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
    <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
  </StrictMode>,
)
