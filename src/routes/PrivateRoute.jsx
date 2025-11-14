import { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../providers/AuthProvider';
import LoadingSpinner from '../components/common/LoadingSpinner';
import PropTypes from 'prop-types';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    // Show custom loading spinner while Firebase checks auth state
    return <LoadingSpinner />;
  }

  if (user) {
    return children;
  }

  // Redirect to login, storing the current location to redirect back after successful login
  return <Navigate state={location.pathname} to="/login" replace />;
};

PrivateRoute.propTypes = {
  children: PropTypes.node.isRequired,
};

export default PrivateRoute;