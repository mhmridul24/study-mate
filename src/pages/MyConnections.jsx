import { useContext, useEffect, useState } from 'react';
import useAxiosSecure from '../hooks/useAxiosSecure';
import { AuthContext } from '../providers/AuthProvider';
import LoadingSpinner from '../components/common/LoadingSpinner';
import PartnerTable from '../components/partner/PartnerTable';
import { FaUsers, FaEdit } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

const MyConnections = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);

  const fetchRequests = () => {
    if (!user?.email) return;
    setLoading(true);

    // Fetch requests sent by the logged-in user
    // The server should query the requests collection where requesterEmail matches user.email
    axiosSecure.get(`/partner-requests?email=${user.email}`) 
      .then(res => {
        setRequests(res.data);
        setLoading(false);
      })
      .catch(error => {
        toast.error("Failed to load connections.");
        console.error(error);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchRequests();
  }, [user, axiosSecure]);

  // --- DELETE Operation ---
  const handleDeleteRequest = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.delete(`/partner-requests/${id}`)
          .then(res => {
            if (res.data.deletedCount > 0) {
              toast.success('Connection request deleted successfully!');
              // Update UI state
              setRequests(requests.filter(req => req._id !== id));
            }
          })
          .catch(error => {
            toast.error("Deletion failed.");
            console.error(error);
          });
      }
    });
  };

  // --- UPDATE Operation Handlers ---
  const handleOpenUpdateModal = (request) => {
    setSelectedRequest(request);
    setIsModalOpen(true);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    const form = e.target;
    
    // In this basic version, we only allow updating the optional message, but in a real app, 
    // you might allow updating a small note/preferred meeting time related to the request.
    const updatedData = {
        // Example of an editable field:
        // message: form.message.value
        partnerStudyMode: form.partnerStudyMode.value
    };

    axiosSecure.patch(`/partner-requests/${selectedRequest._id}`, updatedData)
      .then(res => {
        if (res.data.modifiedCount > 0) {
          toast.success('Connection request updated successfully!');
          setIsModalOpen(false);
          fetchRequests(); // Re-fetch data to update table
        } else {
            toast.info('No changes were made.');
            setIsModalOpen(false);
        }
      })
      .catch(error => {
        toast.error("Update failed.");
        console.error(error);
      });
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="py-10 bg-gray-50 min-h-[80vh]">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-10">
          <FaUsers className="inline-block mr-3 text-primary-600" /> My Connections
        </h2>

        {requests.length > 0 ? (
          <PartnerTable 
            requests={requests}
            handleOpenUpdateModal={handleOpenUpdateModal}
            handleDeleteRequest={handleDeleteRequest}
          />
        ) : (
          <div className="text-center py-20 bg-white rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-gray-700">No Connection Requests Sent Yet</h3>
            <p className="text-gray-500 mt-2">Go to the Find Partners page to start collaborating!</p>
          </div>
        )}
      </div>

      {/* Update Modal */}
      {isModalOpen && selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <FaEdit className="mr-3 text-primary-600"/> Update Request for {selectedRequest.partnerName}
            </h3>
            <form onSubmit={handleUpdate} className="space-y-4">
                
                {/* Example of an editable field (changing the requested study mode) */}
                <div>
                    <label className="label">Preferred Study Mode</label>
                    <select 
                        name="partnerStudyMode" 
                        defaultValue={selectedRequest.partnerStudyMode} 
                        required 
                        className="select select-bordered w-full"
                    >
                        <option value="Online">Online</option>
                        <option value="Offline">Offline</option>
                    </select>
                </div>
                
                <div className="flex justify-end space-x-4 pt-4">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-ghost">
                        Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                        Save Changes
                    </button>
                </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyConnections;