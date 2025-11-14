import { Link } from 'react-router-dom';
import {
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaBookOpen,
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-gray-700 pb-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <FaBookOpen className="text-3xl text-primary-400" />
              <h2 className="text-3xl font-extrabold text-white">StudyMate</h2>
            </Link>
            <p className="text-gray-400 max-w-sm">
              StudyMate is a platform designed to help students connect and
              collaborate for better learning outcomes, making education more
              interactive, engaging, and goal-oriented.
            </p>
          </div>

          {/* Quick Links (Example) */}
          <div>
            <h3 className="text-xl font-semibold mb-4 border-b border-primary-400 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-primary-400">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/find-partners"
                  className="text-gray-400 hover:text-primary-400"
                >
                  Find Partners
                </Link>
              </li>
              <li>
                <Link
                  to="/create-partner-profile"
                  className="text-gray-400 hover:text-primary-400"
                >
                  Create Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4 border-b border-primary-400 pb-2">
              Connect With Us
            </h3>
            <div className="flex space-x-4">
              <a
                href="#"
                aria-label="Facebook"
                className="text-gray-400 hover:text-primary-400 transition"
              >
                <FaFacebook className="text-2xl" />
              </a>
              <a
                href="#"
                aria-label="X (formerly Twitter)"
                className="text-gray-400 hover:text-primary-400 transition"
              >
                {/* Using FaTwitter as a placeholder for the new X logo for simplicity in this initial code, but you should use a proper X icon later */}
                <FaTwitter className="text-2xl" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="text-gray-400 hover:text-primary-400 transition"
              >
                <FaLinkedin className="text-2xl" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="text-gray-400 hover:text-primary-400 transition"
              >
                <FaInstagram className="text-2xl" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Information */}
        <div className="text-center pt-6 text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} StudyMate. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;