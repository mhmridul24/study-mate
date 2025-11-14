import { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../providers/AuthProvider';
import { toast } from 'react-toastify';
import { FaGoogle, FaEye, FaEyeSlash } from 'react-icons/fa';
import { validatePassword } from '../../utils/passwordValidation';

const RegisterForm = () => {
  const { createUser, googleSignIn, userUpdateProfile } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  // Determine where to redirect after successful registration
  const from = location.state || '/';

  // Handle standard email/password registration
  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const photoURL = form.photo.value;
    const password = form.password.value;

    // Validate Password
    const validationError = validatePassword(password);
    if (validationError) {
      setPasswordError(validationError);
      return;
    }
    setPasswordError(''); // Clear previous error

    createUser(email, password)
      .then((result) => {
        // Update user profile with Name and Photo URL
        userUpdateProfile(name, photoURL)
          .then(() => {
            // Successful registration and profile update
            toast.success('Registration successful! Welcome to StudyMate.');
            // Navigate to the desired route or Home
            navigate(from, { replace: true });
          })
          .catch((error) => {
            toast.warn('Account created, but could not update profile photo/name.');
            console.error(error);
          });
      })
      .catch((error) => {
        // Failed registration
        toast.error(`Registration failed: ${error.message}`);
        console.error(error);
      });
  };

  // Handle Google social registration
  const handleGoogleSignIn = () => {
    googleSignIn()
      .then((result) => {
        // Successful Google registration/login
        toast.success(`Welcome, ${result.user.displayName || result.user.email}!`);
        // Navigate to the desired route or Home
        navigate(from, { replace: true });

        // TODO: Handle first-time registration on server/database.
      })
      .catch((error) => {
        toast.error(`Google sign-up failed: ${error.message}`);
        console.error(error);
      });
  };

  return (
    <form onSubmit={handleRegister} className="space-y-4">
      {/* Name Field */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
          Full Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          placeholder="John Doe"
        />
      </div>

      {/* Email Field */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          placeholder="your@email.com"
        />
      </div>

      {/* Photo URL Field */}
      <div>
        <label htmlFor="photo" className="block text-sm font-medium text-gray-700">
          Photo URL (Optional)
        </label>
        <input
          id="photo"
          name="photo"
          type="url"
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          placeholder="https://i.ibb.co/your-profile.jpg"
        />
      </div>

      {/* Password Field */}
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700">
          Password
        </label>
        <div className="mt-1 relative rounded-md shadow-sm">
          <input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            required
            className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
            placeholder="********"
            onChange={() => passwordError && setPasswordError('')} // Clear error on change
          />
          <span
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>
        {passwordError && (
          <p className="mt-2 text-sm text-red-600">{passwordError}</p>
        )}
      </div>

      {/* Register Button */}
      <button
        type="submit"
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-black bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition duration-150"
      >
        Register
      </button>

      {/* Or Separator and Google Login */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-gray-500">
            Or continue with
          </span>
        </div>
      </div>
      <button
        onClick={handleGoogleSignIn}
        type="button"
        className="w-full flex justify-center items-center space-x-2 py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition duration-150"
      >
        <FaGoogle className="text-lg text-red-500" />
        <span>Register with Google</span>
      </button>

      {/* Login Link */}
      <div className="text-center text-sm">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-medium text-primary-600 hover:text-primary-500"
        >
          Login here
        </Link>
      </div>
    </form>
  );
};

export default RegisterForm;