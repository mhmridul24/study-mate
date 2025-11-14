import { useContext } from 'react';
import { AuthContext } from '../providers/AuthProvider';
import { FaUserCircle, FaEnvelope, FaPen } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <div className="text-center py-20">Please log in to view your profile.</div>;
  }

  return (
    <div className="py-10 bg-gray-50 min-h-[80vh] flex items-start justify-center">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-xl border border-primary-200">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Your Profile</h2>
        
        <div className="flex flex-col items-center">
          {/* Profile Picture */}
          {user.photoURL ? (
            <img
              src={user.photoURL}
              alt={user.displayName || 'Profile'}
              className="w-32 h-32 rounded-full object-cover border-4 border-primary-600 shadow-lg mb-6"
            />
          ) : (
            <FaUserCircle className="w-32 h-32 text-gray-400 mb-6" />
          )}

          {/* User Details */}
          <div className="text-left w-full space-y-4">
            <div className="border-b pb-2">
              <p className="text-sm font-medium text-gray-500">Name</p>
              <p className="text-xl font-semibold text-gray-800">{user.displayName || 'N/A'}</p>
            </div>
            <div className="border-b pb-2">
              <p className="text-sm font-medium text-gray-500">Email</p>
              <p className="text-xl font-semibold text-gray-800 flex items-center">
                <FaEnvelope className="mr-2 text-primary-600" />
                {user.email}
              </p>
            </div>
            <div className="border-b pb-2">
              <p className="text-sm font-medium text-gray-500">Account Status</p>
              <p className={`text-xl font-semibold ${user.emailVerified ? 'text-green-600' : 'text-red-600'}`}>
                {user.emailVerified ? 'Verified' : 'Unverified (Email Verification Not Implemented)'}
              </p>
            </div>
          </div>
        </div>

        {/* Action Button (e.g., Edit Profile - optional feature) */}
        <div className="mt-8">
            <Link to="/create-partner-profile" className="w-full flex items-center justify-center py-3 px-4 rounded-lg text-white font-semibold bg-primary-600 hover:bg-primary-700 transition">
                <FaPen className="mr-2" /> View/Update Partner Profile
            </Link>
        </div>
      </div>
    </div>
  );
};

export default Profile;