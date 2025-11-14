import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { FaStar, FaMapMarkerAlt, FaLaptopCode, FaUserTie } from 'react-icons/fa';
import { useContext } from 'react';
import { AuthContext } from '../../providers/AuthProvider';

const PartnerCard = ({ partner }) => {
  const { user } = useContext(AuthContext);

  const renderStars = (rating) => {
    // Renders 5 stars, coloring them based on the rating value
    return Array(5).fill(0).map((_, i) => (
        <FaStar key={i} className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`} />
    ));
  };

  const detailPath = user ? `/partner/${partner._id}` : '/login';

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden flex flex-col h-full border border-gray-200">
      <div className="p-6 flex flex-col flex-grow">
        {/* Image and Header */}
        <div className="flex items-center space-x-4 mb-4">
            <img
            className="w-20 h-20 rounded-full object-cover border-4 border-primary-100"
            src={partner.profileimage || 'https://i.ibb.co/profile-default.jpg'}
            alt={partner.name}
            />
            <div>
                <h3 className="text-xl font-bold text-gray-900">{partner.name}</h3>
                <div className="flex items-center text-sm mt-1">
                    <FaUserTie className="text-primary-600 mr-2" />
                    <span className="text-gray-600 font-semibold">{partner.experienceLevel}</span>
                </div>
            </div>
        </div>

        {/* Details */}
        <div className="space-y-2 flex-grow mb-4">
          <p className="flex items-center text-gray-700">
            <FaLaptopCode className="text-primary-600 mr-2" />
            <span className="font-medium">Subject:</span> {partner.subject}
          </p>
          <p className="flex items-center text-gray-700">
            <FaMapMarkerAlt className="text-primary-600 mr-2" />
            <span className="font-medium">Mode:</span> {partner.studyMode || 'Online/Offline'}
          </p>
        </div>

        {/* Rating and Button */}
        <div className="mt-auto pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-1">
                    {renderStars(partner.rating)}
                    <span className="text-sm font-semibold text-gray-800 ml-1">
                        ({partner.rating ? partner.rating.toFixed(1) : 0})
                    </span>
                </div>
                <span className="text-sm text-gray-500">{partner.patnerCount || 0} Connections</span>
            </div>
            
           <Link
  to={detailPath}
  className="w-full text-center py-2 px-4 rounded-md text-sm font-medium text-black bg-primary-600 hover:bg-primary-700 border border-gray-600 transition duration-150"
>
  View Profile
</Link>
        </div>
      </div>
    </div>
  );
};

PartnerCard.propTypes = {
  partner: PropTypes.object.isRequired,
};

export default PartnerCard;