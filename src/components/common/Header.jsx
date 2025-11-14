import { useContext, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AuthContext } from '../../providers/AuthProvider';
import { FaUserCircle, FaBookOpen } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Header = () => {
  const { user, logOut } = useContext(AuthContext);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Navigation Links array
  const publicLinks = [
    { path: '/', name: 'Home' },
    { path: '/find-partners', name: 'Find Partners' },
  ];
  const privateLinks = [
    { path: '/create-partner-profile', name: 'Create Partner Profile' },
    { path: '/my-connections', name: 'My Connections' },
  ];

  const handleLogout = () => {
    setIsDropdownOpen(false);
    logOut().catch((error) => toast.error(`Logout failed: ${error.message}`));
  };

  const navLinks = (
    <>
      {publicLinks.map((link) => (
        <li key={link.path}>
          <NavLink
            to={link.path}
            className={({ isActive }) =>
              isActive
                ? 'text-primary-600 font-bold border-b-2 border-primary-600'
                : 'text-gray-700 hover:text-primary-600'
            }
          >
            {link.name}
          </NavLink>
        </li>
      ))}
      {user &&
        privateLinks.map((link) => (
          <li key={link.path}>
            <NavLink
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? 'text-primary-600 font-bold border-b-2 border-primary-600'
                  : 'text-gray-700 hover:text-primary-600'
              }
            >
              {link.name}
            </NavLink>
        </li>
        ))}
    </>
  );

  return (
    <header className="shadow-md bg-white dark:bg-gray-800 sticky top-0 z-[90] transition duration-300">
    
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo and Name */}
        <Link to="/" className="flex items-center space-x-2">
          <FaBookOpen className="text-3xl text-primary-600" />
          <h1 className="text-2xl font-extrabold text-gray-800">StudyMate</h1>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex">
          <ul className="flex space-x-6 items-center">{navLinks}</ul>
        </nav>

        {/* Auth Buttons / Profile Photo */}
        <div className="flex items-center space-x-4">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="focus:outline-none"
              >
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || 'Profile'}
                    className="w-10 h-10 rounded-full object-cover border-2 border-primary-600"
                  />
                ) : (
                  <FaUserCircle className="w-10 h-10 text-gray-500 hover:text-primary-600" />
                )}
              </button>
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-20">
                  <Link
                    to="/profile"
                    onClick={() => setIsDropdownOpen(false)}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-x-2 hidden md:block">
              <Link to="/login" className="btn btn-ghost">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary">
                Register
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16m-7 6h7'}
              ></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMenuOpen && (
        <div className="md:hidden">
          <ul className="flex flex-col space-y-2 p-4 border-t border-gray-200">
            {navLinks}
            {!user && (
              <>
                <li>
                  <Link to="/login" className="block w-full py-2 text-gray-700 hover:bg-gray-100">
                    Login
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="block w-full py-2 text-primary-600 font-bold hover:bg-gray-100">
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;