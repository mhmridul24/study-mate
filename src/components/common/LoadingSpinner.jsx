import { FaSpinner } from 'react-icons/fa';

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <FaSpinner className="animate-spin text-primary-600 text-6xl" />
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default LoadingSpinner;