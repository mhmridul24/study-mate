import { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../providers/AuthProvider';
import { toast } from 'react-toastify';
import { FaGoogle, FaEye, FaEyeSlash } from 'react-icons/fa';

const LoginForm = () => {
  const { signIn, googleSignIn } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Determine where to redirect after successful login
  const from = location.state || '/';

  // Handle standard email/password login
  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signIn(email, password)
      .then((result) => {
        // Successful login
        toast.success(`Welcome, ${result.user.displayName || result.user.email}!`);
        // Navigate to the desired route or Home
        navigate(from, { replace: true });

        // TODO: In a real project, fetch JWT and store it here.
      })
      .catch((error) => {
        // Failed login
        toast.error(`Login failed: ${error.message}`);
        console.error(error);
      });
  };

  // Handle Google social login
  const handleGoogleSignIn = () => {
    googleSignIn()
      .then((result) => {
        // Successful Google login/registration
        toast.success(`Welcome, ${result.user.displayName || result.user.email}!`);
        // Navigate to the desired route or Home
        navigate(from, { replace: true });
        
        // TODO: In a real project, handle first-time registration on server/database.
      })
      .catch((error) => {
        toast.error(`Google sign-in failed: ${error.message}`);
        console.error(error);
      });
  };

  return (
    <form onSubmit={handleLogin} className="space-y-6">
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
          />
          <span
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>
      </div>

      {/* Forget Password & Login Button */}
      <div className="flex items-center justify-between">
        <Link
          to="#"
          className="text-sm font-medium text-primary-600 hover:text-primary-500"
        >
          Forget Password? (Not Implemented)
        </Link>
        <button
          type="submit"
          className="w-full md:w-auto flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-black bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition duration-150"
        >
          Login
        </button>
      </div>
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

      {/* Google Login Button */}
      <button
        onClick={handleGoogleSignIn}
        type="button"
        className="w-full flex justify-center items-center space-x-2 py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition duration-150"
      >
        <FaGoogle className="text-lg text-red-500" />
        <span>Login with Google</span>
      </button>

      {/* Register Link */}
      <div className="text-center text-sm">
        Don't have an account?{' '}
        <Link
          to="/register"
          className="font-medium text-primary-600 hover:text-primary-500"
        >
          Register here
        </Link>
      </div>
    </form>
  );
};

export default LoginForm;