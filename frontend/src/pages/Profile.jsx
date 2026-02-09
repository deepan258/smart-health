import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaEdit, FaSave } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Profile = () => {
    const { user } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '+1 (555) 123-4567',
        location: user?.location || 'New York, USA',
        bio: user?.bio || 'Passionate about health and wellness.'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would typically update the user content in backend
        setIsEditing(false);
        toast.success("Profile updated successfully!");
        // Update local storage if needed or context
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                {/* Header/Banner */}
                <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600"></div>

                <div className="relative px-6 pb-6">
                    {/* Profile Image - overlapped */}
                    <div className="absolute -top-16 left-6">
                        <div className="h-32 w-32 rounded-full border-4 border-white bg-white shadow-md flex items-center justify-center overflow-hidden">
                            <FaUser className="text-6xl text-gray-300" />
                        </div>
                    </div>

                    <div className="pt-20">
                        <div className="flex justify-between items-start">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">{formData.name}</h1>
                                <p className="text-gray-500">{formData.location}</p>
                            </div>
                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                            >
                                {isEditing ? <><FaSave /> Save View</> : <><FaEdit /> Edit Profile</>}
                            </button>
                        </div>

                        {/* Form / View Mode */}
                        <div className="mt-8">
                            <form onSubmit={handleSubmit}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Full Name</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <FaUser className="text-gray-400" />
                                            </div>
                                            <input
                                                type="text"
                                                name="name"
                                                disabled={!isEditing}
                                                value={formData.name}
                                                onChange={handleChange}
                                                className={`pl-10 w-full p-3 rounded-lg border ${isEditing ? 'border-blue-300 ring-2 ring-blue-100' : 'border-gray-200 bg-gray-50'} focus:outline-none transition-all`}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Email Address</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <FaEnvelope className="text-gray-400" />
                                            </div>
                                            <input
                                                type="email"
                                                name="email"
                                                disabled={!isEditing}
                                                value={formData.email}
                                                onChange={handleChange}
                                                className={`pl-10 w-full p-3 rounded-lg border ${isEditing ? 'border-blue-300 ring-2 ring-blue-100' : 'border-gray-200 bg-gray-50'} focus:outline-none transition-all`}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Phone Number</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <FaPhone className="text-gray-400" />
                                            </div>
                                            <input
                                                type="tel"
                                                name="phone"
                                                disabled={!isEditing}
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className={`pl-10 w-full p-3 rounded-lg border ${isEditing ? 'border-blue-300 ring-2 ring-blue-100' : 'border-gray-200 bg-gray-50'} focus:outline-none transition-all`}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Location</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <FaMapMarkerAlt className="text-gray-400" />
                                            </div>
                                            <input
                                                type="text"
                                                name="location"
                                                disabled={!isEditing}
                                                value={formData.location}
                                                onChange={handleChange}
                                                className={`pl-10 w-full p-3 rounded-lg border ${isEditing ? 'border-blue-300 ring-2 ring-blue-100' : 'border-gray-200 bg-gray-50'} focus:outline-none transition-all`}
                                            />
                                        </div>
                                    </div>

                                    <div className="md:col-span-2 space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Bio</label>
                                        <textarea
                                            name="bio"
                                            rows="4"
                                            disabled={!isEditing}
                                            value={formData.bio}
                                            onChange={handleChange}
                                            className={`w-full p-3 rounded-lg border ${isEditing ? 'border-blue-300 ring-2 ring-blue-100' : 'border-gray-200 bg-gray-50'} focus:outline-none transition-all`}
                                        />
                                    </div>
                                </div>
                                {isEditing && (
                                    <div className="mt-6 flex justify-end">
                                        <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-md">
                                            Save Changes
                                        </button>
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
