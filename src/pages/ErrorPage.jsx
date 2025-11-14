import { Link } from 'react-router-dom';
import { FaExclamationTriangle } from 'react-icons/fa';

const ErrorPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center p-4">
      <FaExclamationTriangle className="text-9xl text-red-500 mb-6" />
      <h1 className="text-6xl font-extrabold text-gray-800 mb-4">404</h1>
      <h2 className="text-3xl font-semibold text-gray-600 mb-8">
        Page Not Found
      </h2>
      <p className="text-lg text-gray-500 mb-8">
        Oops! The study partner you are looking for doesn't exist here.
      </p>
      <Link
        to="/"
        className="px-6 py-3 bg-primary-600 text-black font-medium rounded-lg shadow-md hover:bg-primary-700 transition duration-300"
      >
        Go Back to Home
      </Link>
    </div>
  );
};

export default ErrorPage;