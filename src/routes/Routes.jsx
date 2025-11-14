import { createBrowserRouter } from 'react-router-dom';

// Assuming:
// 1. Your layout file is MainLayout.jsx (singular, standard naming)
// 2. Your pages folder is pages (lowercase)
import MainLayout from '../layouts/MainLayout'; 

import Home from '../pages/Home';
import FindPartners from '../pages/FindPartners';
import Login from '../pages/Login';
import Register from '../pages/Register';
import ErrorPage from '../pages/ErrorPage';
import PrivateRoute from './PrivateRoute'; 
import CreatePartnerProfile from '../pages/CreatePartnerProfile';
import MyConnections from '../pages/MyConnections';
import DetailsPage from '../pages/DetailsPage';
import Profile from '../pages/Profile';

const Routes = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/find-partners',
        element: <FindPartners />,
      },
      {
        path: '/login',
        element: <Login />,
      },
      {
        path: '/register',
        element: <Register />,
      },
      // Private Routes
      {
        path: '/partner/:id',
        element: <PrivateRoute><DetailsPage /></PrivateRoute>,
      },
      {
        path: '/create-partner-profile',
        element: <PrivateRoute><CreatePartnerProfile /></PrivateRoute>,
      },
      {
        path: '/my-connections',
        element: <PrivateRoute><MyConnections /></PrivateRoute>,
      },
      {
        path: '/profile',
        element: <PrivateRoute><Profile /></PrivateRoute>,
      },
    ],
  },
]);

export default Routes;