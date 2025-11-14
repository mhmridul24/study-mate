import { useContext } from 'react';
import { AuthContext } from '../providers/AuthProvider';
import useAxiosSecure from '../hooks/useAxiosSecure';
import { toast } from 'react-toastify';
import { FaUserPlus, FaSave } from 'react-icons/fa';

const CreatePartnerProfile = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();

  const handleCreateProfile = async (e) => {
    e.preventDefault();
    const form = e.target;

    const newPartnerProfile = {
      name: form.name.value,
      profileimage: form.profileimage.value,
      subject: form.subject.value,
      studyMode: form.studyMode.value,
      availabilityTime: form.availabilityTime.value,
      location: form.location.value,
      experienceLevel: form.experienceLevel.value,
      rating: 0,
      patnerCount: 0,
      email: user.email,
    };

    console.log('Sending Profile Data:', newPartnerProfile);

    try {
      const res = await axiosSecure.post('/partner-profiles', newPartnerProfile);

      if (res.data.insertedId || res.data.acknowledged) {
        toast.success('Partner Profile created successfully!');
        form.reset();
      } else {
        toast.error('Failed to create profile. Please try again.');
      }
    } catch (error) {
      console.error("Profile creation error:", error.response?.data || error.message);
      toast.error(error.response?.data?.message || 'An error occurred while saving the profile.');
    }
  };

  if (!user) return <p className="text-center text-gray-500 py-10">Loading user data...</p>;

  return (
    <div className="py-10 bg-gray-50 min-h-[80vh]">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="bg-white p-8 rounded-lg shadow-xl border border-primary-200">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6 flex items-center justify-center">
            <FaUserPlus className="mr-3 text-primary-600" /> Create Partner Profile
          </h2>
          <p className="text-center text-gray-500 mb-8">
            Tell us about your study preferences to connect with others.
          </p>

          <form onSubmit={handleCreateProfile} className="space-y-4">
            {/* Name and Image URL */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label">Full Name</label>
                <input name="name" type="text" defaultValue={user?.displayName || ''} required className="input input-bordered w-full" />
              </div>
              <div>
                <label className="label">Profile Image URL</label>
                <input name="profileimage" type="url" defaultValue={user?.photoURL || ''} required className="input input-bordered w-full" />
              </div>
            </div>

            {/* Subject and Study Mode */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label">Subject</label>
                <input name="subject" type="text" placeholder="e.g., Programming, Math, History" required className="input input-bordered w-full" />
              </div>
              <div>
                <label className="label">Study Mode</label>
                <select name="studyMode" required className="select select-bordered w-full">
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                </select>
              </div>
            </div>

            {/* Availability and Location */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label">Availability Time</label>
                <input name="availabilityTime" type="text" placeholder="e.g., Evening 6–9 PM" required className="input input-bordered w-full" />
              </div>
              <div>
                <label className="label">Location (City/Area)</label>
                <input name="location" type="text" placeholder="e.g., Dhaka, London" required className="input input-bordered w-full" />
              </div>
            </div>

            {/* Experience Level and Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label">Experience Level</label>
                <select name="experienceLevel" required className="select select-bordered w-full">
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Expert">Expert</option>
                </select>
              </div>
              <div>
                <label className="label">Email (Read-Only)</label>
                <input name="email" type="email" value={user?.email || ''} readOnly className="input input-bordered w-full bg-gray-100 cursor-not-allowed" />
              </div>
            </div>

            <div className="pt-4">
              <button type="submit" className="w-full flex items-center justify-center py-3 px-4 rounded-lg text-black font-semibold bg-primary-600 hover:bg-primary-700 transition">
                <FaSave className="mr-2" /> Create Profile
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreatePartnerProfile;
