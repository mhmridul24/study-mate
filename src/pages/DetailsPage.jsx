import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect, useContext } from 'react';
import useAxiosSecure from '../hooks/useAxiosSecure';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { toast } from 'react-toastify';
import { FaStar, FaHandshake, FaEnvelope, FaMapMarkerAlt, FaClock, FaLaptopCode, FaUserTie } from 'react-icons/fa';
import { AuthContext } from '../providers/AuthProvider';

// Placeholder function for fetching single partner details
const fetchPartnerDetails = (id) => {
    // In a real app, you'd use axiosSecure.get(`/partner-profiles/${id}`)
    const partnerData = {
        _id: id,
        name: 'Jane Doe (Demo)',
        profileimage: 'https://i.ibb.co/L5hYw49/p3.jpg',
        subject: 'Advanced Physics, Calculus',
        studyMode: 'Offline',
        availabilityTime: 'Weekends 10 AM - 1 PM',
        location: 'Gulshan, Dhaka',
        experienceLevel: 'Expert',
        rating: 4.8,
        patnerCount: 42,
        email: 'janedoe@example.com', // Partner's email
    };
    return partnerData;
};

const DetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();

  const [partner, setPartner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isRequestSent, setIsRequestSent] = useState(false); // To prevent duplicate requests

  useEffect(() => {
    // Fetch partner details
    setLoading(true);
    // Replace with actual API call:
    // axiosSecure.get(`/partner-profiles/${id}`).then(res => {
    //    setPartner(res.data);
    //    setLoading(false);
    // });
    
    // Using placeholder data:
    const data = fetchPartnerDetails(id);
    setPartner(data);
    setLoading(false);
  }, [id, axiosSecure]);

  const handleSendRequest = async () => {
    if (!user || !partner) return;

    const partnerRequestData = {
      partnerId: partner._id,
      partnerName: partner.name,
      partnerProfileImage: partner.profileimage,
      partnerSubject: partner.subject,
      partnerStudyMode: partner.studyMode,
      partnerEmail: partner.email, // Partner's email
      requesterEmail: user.email, // Logged-in user's email
      requestDate: new Date().toISOString(),
      // Optional: Add a short message field if you implement the optional requirement
    };

    try {
      // 1. Send the partner request to a new collection
      const requestResponse = await axiosSecure.post('/partner-requests', partnerRequestData); 

      // 2. Increment the partner count of the specific partner's profile ($inc)
      const incResponse = await axiosSecure.patch(`/partner-profiles/increment/${partner._id}`); // Server handles the $inc

      if (requestResponse.data.insertedId && incResponse.data.modifiedCount > 0) {
        toast.success('Partner Request Sent Successfully!');
        setIsRequestSent(true);
        // Optional: Update the UI with the new partner count without a full reload
        setPartner(prev => ({ ...prev, patnerCount: prev.patnerCount + 1 }));
      } else {
        // This is where backend validation for duplicates would return a specific error
        toast.warn(requestResponse.data.message || 'Request failed. Possible duplicate request.');
      }
    } catch (error) {
        // Handle backend validation errors (e.g., 400 for duplicate request)
        if (error.response?.status === 400 && error.response?.data?.message.includes('duplicate')) {
            toast.error('You have already sent a request to this partner!');
        } else {
            toast.error('Failed to send request. Please try again.');
        }
      console.error('Request submission error:', error);
    }
  };

  if (loading || !partner) {
    return <LoadingSpinner />;
  }

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
        <FaStar key={i} className={`h-5 w-5 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`} />
    ));
  };


  return (
    <div className="py-10 bg-gray-50 min-h-[80vh]">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="bg-white p-8 rounded-lg shadow-xl border border-primary-200">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row items-center justify-between border-b pb-6 mb-6">
            <div className="flex items-center space-x-6">
              <img
                src={partner.profileimage}
                alt={partner.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-primary-600 shadow-md"
              />
              <div>
                <h1 className="text-4xl font-bold text-gray-900">{partner.name}</h1>
                <div className="flex items-center mt-1">
                    {renderStars(partner.rating)}
                    <span className="ml-2 text-xl font-semibold text-gray-700">({partner.rating.toFixed(1)})</span>
                </div>
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-800 border-b pb-2">Study Profile</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-lg">
                <p className="flex items-center"><FaLaptopCode className="mr-3 text-primary-600" /> **Subject:** {partner.subject}</p>
                <p className="flex items-center"><FaUserTie className="mr-3 text-primary-600" /> **Experience Level:** {partner.experienceLevel}</p>
                <p className="flex items-center"><FaMapMarkerAlt className="mr-3 text-primary-600" /> **Location:** {partner.location}</p>
                <p className="flex items-center"><FaClock className="mr-3 text-primary-600" /> **Availability:** {partner.availabilityTime}</p>
                <p className="flex items-center"><FaEnvelope className="mr-3 text-primary-600" /> **Study Mode:** {partner.studyMode}</p>
                <p className="flex items-center"><FaHandshake className="mr-3 text-primary-600" /> **Connections:** {partner.patnerCount}</p>
            </div>
          </div>

          {/* Request Button */}
          <div className="mt-8 pt-6 border-t">
            <button 
                onClick={handleSendRequest}
                disabled={isRequestSent}
                className={`w-full flex items-center justify-center py-3 px-4 rounded-lg text-white font-semibold transition ${
                    isRequestSent 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-primary-600 hover:bg-primary-700'
                }`}
            >
                <FaHandshake className="mr-2" /> 
                {isRequestSent ? 'Request Sent' : 'Send Partner Request'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsPage;