import { useEffect, useState } from 'react';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import PartnerCard from '../partner/PartnerCard';
import LoadingSpinner from '../common/LoadingSpinner';
import { toast } from 'react-toastify';
import { FaStar, FaUsers } from 'react-icons/fa';

// Placeholder Structure for Top Partners Data
// In a real scenario, this data would come from the API endpoint: /top-partners
const placeholderPartners = [
  {
    _id: '1',
    name: 'Aisha Rahman',
    profileimage: 'https://i.ibb.co.com/C5QMx7K5/shahid-afridi.jpg',
    subject: 'Mathematics, Physics',
    experienceLevel: 'Expert',
    rating: 4.9,
    patnerCount: 50,
  },
  {
    _id: '2',
    name: 'Mridul Hasan',
    profileimage: 'https://i.ibb.co.com/MDgh37TN/IMG-20200617-transparent.png',
    subject: 'Programming (MERN)',
    experienceLevel: 'Intermediate',
    rating: 4.7,
    patnerCount: 35,
  },
  {
    _id: '3',
    name: 'Sarah Khan',
    profileimage: 'https://i.ibb.co.com/8gT5RMBy/Gemini-Generated-Image-dzzny1dzzny1dzzn.png',
    subject: 'English Literature',
    experienceLevel: 'Beginner',
    rating: 4.5,
    patnerCount: 28,
  },
];

const TopPartners = () => {
  // const axiosSecure = useAxiosSecure(); // Use this when connecting to the server
  const [topPartners, setTopPartners] = useState(placeholderPartners);
  const [loading, setLoading] = useState(false); // Set to true when fetching from server

  useEffect(() => {
    // FAKE DATA FETCHING - REPLACE WITH ACTUAL AXIOS CALL
    // setLoading(true);
    // axiosSecure.get('/top-partners') 
    //   .then(res => {
    //     setTopPartners(res.data);
    //     setLoading(false);
    //   })
    //   .catch(error => {
    //     toast.error("Failed to load top partners.");
    //     console.error(error);
    //     setLoading(false);
    //   });
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-4">
          <FaUsers className="inline-block mr-3 text-primary-600" /> Top Study Partners
        </h2>
        <p className="text-center text-lg text-gray-600 mb-12">
          Meet our highest-rated collaborators ready to help you succeed.
        </p>

        {/* Partner Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {topPartners.map((partner) => (
            <PartnerCard key={partner._id} partner={partner} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopPartners;