import { useState, useEffect } from 'react';
import useAxiosSecure from '../hooks/useAxiosSecure';
import PartnerCard from '../components/partner/PartnerCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { FaSearch, FaSortAmountDownAlt, FaSortAmountUpAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useSearchParams } from 'react-router-dom';

// Placeholder data structure for all partners
const initialPartners = [
  { _id: '1', name: 'Aisha Rahman', profileimage: 'https://i.ibb.co/30zF88R/p1.jpg', subject: 'Mathematics', studyMode: 'Online', experienceLevel: 'Expert', rating: 4.9, patnerCount: 50 },
  { _id: '2', name: 'Mridul Hasan', profileimage: 'https://i.ibb.co/xS2kM0j/p2.jpg', subject: 'Programming', studyMode: 'Offline', experienceLevel: 'Intermediate', rating: 4.7, patnerCount: 35 },
  { _id: '3', name: 'Sarah Khan', profileimage: 'https://i.ibb.co/L5hYw49/p3.jpg', subject: 'English', studyMode: 'Online', experienceLevel: 'Beginner', rating: 4.5, patnerCount: 28 },
  { _id: '4', name: 'David Lee', profileimage: 'https://i.ibb.co/30zF88R/p4.jpg', subject: 'Physics', studyMode: 'Online', experienceLevel: 'Intermediate', rating: 4.1, patnerCount: 10 },
  { _id: '5', name: 'Emily Brown', profileimage: 'https://i.ibb.co/xS2kM0j/p5.jpg', subject: 'Programming', studyMode: 'Offline', experienceLevel: 'Expert', rating: 4.8, patnerCount: 60 },
  { _id: '6', name: 'Farhan Ali', profileimage: 'https://i.ibb.co/L5hYw49/p6.jpg', subject: 'Chemistry', studyMode: 'Online', experienceLevel: 'Beginner', rating: 3.9, patnerCount: 5 },
];

const FindPartners = () => {
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  // State derived from URL search parameters
  const searchSubject = searchParams.get('subject') || '';
  const sortOrder = searchParams.get('sort') || ''; // 'asc' or 'desc' for Experience Level

  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    setLoading(true);
    // Construct the URL with query parameters
    const query = new URLSearchParams();
    if (searchSubject) query.append('subject', searchSubject);
    if (sortOrder) query.append('sort', sortOrder);

    // TODO: Connect to your actual server endpoint
    // Example: const url = `/partners?${query.toString()}`;

    // --- Placeholder Data Logic (Replace with Axios) ---
    let filteredAndSortedPartners = [...initialPartners];
    
    // 1. Search/Filter Logic (using $regex hint - case insensitive partial match)
    if (searchSubject) {
        const regex = new RegExp(searchSubject, 'i');
        filteredAndSortedPartners = filteredAndSortedPartners.filter(partner => 
            regex.test(partner.subject)
        );
    }

    // 2. Sort Logic (Experience Level: Beginner=1, Intermediate=2, Expert=3)
    const experienceMap = { 'Beginner': 1, 'Intermediate': 2, 'Expert': 3 };
    if (sortOrder === 'asc' || sortOrder === 'desc') {
        filteredAndSortedPartners.sort((a, b) => {
            const levelA = experienceMap[a.experienceLevel] || 0;
            const levelB = experienceMap[b.experienceLevel] || 0;

            if (sortOrder === 'asc') {
                return levelA - levelB;
            } else {
                return levelB - levelA;
            }
        });
    }

    setPartners(filteredAndSortedPartners);
    setLoading(false);
    // --- End Placeholder Logic ---


    // --- Actual Axios Call (Uncomment when ready) ---
    // axiosSecure.get(url)
    //   .then(res => {
    //     setPartners(res.data);
    //     setLoading(false);
    //   })
    //   .catch(error => {
    //     toast.error("Failed to load partners.");
    //     setLoading(false);
    //     console.error(error);
    //   });

  }, [searchSubject, sortOrder, axiosSecure]);


  const handleSearch = (e) => {
    e.preventDefault();
    const subject = e.target.search.value;
    const newParams = new URLSearchParams(searchParams);
    if (subject) {
        newParams.set('subject', subject);
    } else {
        newParams.delete('subject');
    }
    setSearchParams(newParams);
  };

  const handleSort = (order) => {
    const newParams = new URLSearchParams(searchParams);
    if (order) {
        newParams.set('sort', order);
    } else {
        newParams.delete('sort');
    }
    setSearchParams(newParams);
  };


  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="py-10 bg-gray-50 min-h-[80vh]">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-10">
          <FaSearch className="inline-block mr-3 text-primary-600" /> Find Your Study Partner
        </h2>

        {/* Search and Sort Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 space-y-4 md:space-y-0">
          
          {/* Sort Button (Left Side) */}
          <div className="flex space-x-2">
            <button
              onClick={() => handleSort(sortOrder === 'desc' ? 'asc' : 'desc')}
              className="btn btn-outline-primary flex items-center"
            >
              {sortOrder === 'desc' ? <FaSortAmountDownAlt className="mr-2" /> : <FaSortAmountUpAlt className="mr-2" />}
              Sort by Experience 
              {sortOrder === 'desc' && ' (Expert First)'}
              {sortOrder === 'asc' && ' (Beginner First)'}
              {!sortOrder && ' (Default)'}
            </button>
            {sortOrder && (
                <button onClick={() => handleSort('')} className="btn btn-ghost text-red-500">
                    Clear Sort
                </button>
            )}
          </div>


          {/* Search Bar (Right Side) */}
          <form onSubmit={handleSearch} className="flex w-full md:w-auto">
            <input
              type="text"
              name="search"
              placeholder="Search by Subject..."
              defaultValue={searchSubject}
              className="input input-bordered w-full md:w-72 rounded-r-none focus:ring-primary-500"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-primary-600 text-white font-medium rounded-r-md hover:bg-primary-700 transition"
            >
              <FaSearch />
            </button>
          </form>
        </div>


        {/* Partner Cards */}
        {partners.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partners.map((partner) => (
              <PartnerCard key={partner._id} partner={partner} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-gray-700">No Partners Found</h3>
            <p className="text-gray-500 mt-2">Try clearing your search or sort filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FindPartners;