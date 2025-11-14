import PropTypes from 'prop-types';
import { FaEdit, FaTrash, FaTimes, FaCheck } from 'react-icons/fa';

const PartnerTable = ({ requests, handleOpenUpdateModal, handleDeleteRequest }) => {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow-md">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-primary-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Partner
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Subject
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Mode
            </th>
            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {requests.map((req) => (
            <tr key={req._id}>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <img
                    className="w-10 h-10 rounded-full object-cover"
                    src={req.partnerProfileImage || 'https://i.ibb.co/profile-default.jpg'}
                    alt={req.partnerName}
                  />
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900">{req.partnerName}</div>
                    <div className="text-xs text-gray-500">{new Date(req.requestDate).toLocaleDateString()}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {req.partnerSubject}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${req.partnerStudyMode === 'Online' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                    {req.partnerStudyMode}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium space-x-3">
                <button
                  onClick={() => handleOpenUpdateModal(req)}
                  className="text-blue-600 hover:text-blue-900 transition"
                  title="Update Request Info (Optional)"
                >
                  <FaEdit className="inline text-lg" />
                </button>
                <button
                  onClick={() => handleDeleteRequest(req._id)}
                  className="text-red-600 hover:text-red-900 transition"
                  title="Delete Request"
                >
                  <FaTrash className="inline text-lg" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

PartnerTable.propTypes = {
    requests: PropTypes.array.isRequired,
    handleOpenUpdateModal: PropTypes.func.isRequired,
    handleDeleteRequest: PropTypes.func.isRequired,
};

export default PartnerTable;