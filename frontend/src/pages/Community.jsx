import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { FaUsers, FaArrowRight, FaSignInAlt, FaCheckCircle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Community = () => {
    const { user } = useAuth();
    const [joinedGroups, setJoinedGroups] = useState([]);

    const groups = [
        { id: 1, name: "Morning Runners", desc: "Start your day with a 5k run.", icon: "🏃" },
        { id: 2, name: "Healthy Eaters", desc: "Share recipes and meal plans.", icon: "🥗" },
        { id: 3, name: "Yoga & Meditation", desc: "Find your inner peace together.", icon: "🧘" },
        { id: 4, name: "Cardio Kings", desc: "High intensity workouts.", icon: "💓" },
        { id: 5, name: "Weight Loss Warriors", desc: "Support for shedding pounds.", icon: "⚖️" },
        { id: 6, name: "Mental Wellness", desc: "Safe space to talk and share.", icon: "🧠" },
    ];

    useEffect(() => {
        if (user?.email) {
            const savedGroups = localStorage.getItem(`joinedGroups_${user.email}`);
            if (savedGroups) {
                setJoinedGroups(JSON.parse(savedGroups));
            }
        }
    }, [user]);

    const handleJoin = (id) => {
        let newGroups;
        if (joinedGroups.includes(id)) {
            newGroups = joinedGroups.filter(groupId => groupId !== id);
            toast.info(`Left Group`);
        } else {
            newGroups = [...joinedGroups, id];
            toast.success(`Joined Group`);
        }
        setJoinedGroups(newGroups);

        if (user?.email) {
            localStorage.setItem(`joinedGroups_${user.email}`, JSON.stringify(newGroups));
        }
    };

    const isJoined = (id) => joinedGroups.includes(id);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">

            {/* Header */}
            <div className="text-center max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Community Support Groups</h1>
                <p className="text-gray-500 text-lg">Join a community of like-minded individuals on the same health journey as you.</p>
            </div>

            {/* Joined Groups Section */}
            {joinedGroups.length > 0 && (
                <div>
                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-green-100 p-2 rounded-lg">
                            <FaCheckCircle className="text-green-600 text-xl" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800">Your Groups</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {groups.filter(g => isJoined(g.id)).map((group) => (
                            <div key={group.id} className="bg-white rounded-2xl p-6 shadow-sm border border-green-100 hover:shadow-md transition-all relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <span className="text-6xl">{group.icon}</span>
                                </div>
                                <div className="flex items-start justify-between mb-4">
                                    <div className="h-14 w-14 bg-green-50 rounded-2xl flex items-center justify-center text-3xl shadow-inner">
                                        {group.icon}
                                    </div>
                                    <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wide">Joined</span>
                                </div>
                                <h3 className="font-bold text-lg text-gray-900 mb-1">{group.name}</h3>
                                <p className="text-gray-500 text-sm mb-6">{group.desc}</p>

                                <button
                                    onClick={() => handleJoin(group.id)}
                                    className="w-full py-2.5 rounded-xl border border-red-100 text-red-500 hover:bg-red-50 font-medium transition-colors text-sm"
                                >
                                    Leave Group
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className="my-10 border-t border-gray-100"></div>
                </div>
            )}

            {/* Available Groups Section */}
            <div>
                <div className="flex items-center gap-3 mb-6">
                    <div className="bg-blue-100 p-2 rounded-lg">
                        <FaUsers className="text-blue-600 text-xl" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">Explore Groups</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {groups.filter(g => !isJoined(g.id)).map((group) => (
                        <div key={group.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all hover:-translate-y-1">
                            <div className="flex items-start justify-between mb-4">
                                <div className="h-14 w-14 bg-blue-50 rounded-2xl flex items-center justify-center text-3xl shadow-inner">
                                    {group.icon}
                                </div>
                            </div>

                            <h3 className="font-bold text-lg text-gray-900 mb-1">{group.name}</h3>
                            <p className="text-gray-500 text-sm mb-6">{group.desc}</p>

                            <button
                                onClick={() => handleJoin(group.id)}
                                className="w-full py-2.5 rounded-xl bg-gray-900 text-white hover:bg-primary transition-colors font-medium text-sm flex items-center justify-center gap-2 group-hover:gap-3"
                            >
                                Join Group <FaArrowRight className="text-xs transition-all" />
                            </button>
                        </div>
                    ))}
                </div>

                {groups.filter(g => !isJoined(g.id)).length === 0 && (
                    <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                        <p className="text-gray-500">You've joined all available groups! 🎉</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Community;

