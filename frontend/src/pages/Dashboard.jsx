import { useEffect, useState } from 'react';
import { getHealthData, syncDeviceData } from '../services/api';
import { HealthLineChart, ActivityBarChart } from '../components/Charts';
import { FaHeartbeat, FaWalking, FaBed, FaBolt, FaEllipsisH, FaPlus, FaVideo, FaMicrophone, FaSearch, FaTimes, FaCalendarAlt, FaComments } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Dashboard = () => {
    const [healthData, setHealthData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [syncing, setSyncing] = useState(false);
    const [alert, setAlert] = useState(null);

    // Modal States
    const [showChat, setShowChat] = useState(false);
    const [showScheduleModal, setShowScheduleModal] = useState(false);
    const [chatMessage, setChatMessage] = useState('');
    const [chatHistory, setChatHistory] = useState([
        { sender: 'bot', text: "Hello! I'm Gia, your AI health assistant. How are you feeling today?" }
    ]);

    const fetchData = async () => {
        try {
            const { data } = await getHealthData();
            setHealthData(data);
        } catch (error) {
            console.error("Error fetching health data", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSync = async () => {
        setSyncing(true);
        const mockData = {
            heartRate: Math.floor(Math.random() * (120 - 60) + 60),
            steps: Math.floor(Math.random() * (10000 - 1000) + 1000),
            sleepHours: Math.floor(Math.random() * (9 - 5) + 5),
            activityLevel: ['Low', 'Moderate', 'High'][Math.floor(Math.random() * 3)],
            cognitiveIndex: Math.floor(Math.random() * (95 - 70) + 70),
            speechScore: Math.floor(Math.random() * (100 - 80) + 80),
        };

        try {
            const { data } = await syncDeviceData(mockData);
            if (data.alert) {
                setAlert(data.alert);
                toast.warn(data.alert);
            } else {
                setAlert(null);
                toast.success("Device synced successfully!");
            }
            await fetchData();
        } catch (error) {
            console.error("Sync failed", error);
            setAlert("Device sync failed.");
            toast.error("Failed to sync device.");
        } finally {
            setSyncing(false);
        }
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!chatMessage.trim()) return;

        const newHistory = [...chatHistory, { sender: 'user', text: chatMessage }];
        setChatHistory(newHistory);
        setChatMessage('');

        // Simulate AI response
        setTimeout(() => {
            setChatHistory(prev => [...prev, {
                sender: 'bot',
                text: "I've logged that for you. Remember to verify any concerns with your doctor."
            }]);
        }, 1000);
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 border-4 border-blue-200 border-t-primary rounded-full animate-spin"></div>
                <p className="text-gray-400 font-medium text-sm">Loading SerenIQ...</p>
            </div>
        </div>
    );

    const latest = healthData[0] || { heartRate: '--', steps: '--', sleepHours: '--', activityLevel: '--', cognitiveIndex: '--', speechScore: '--' };
    const chartHistory = [...healthData].reverse();
    const heartRateData = chartHistory.map(d => ({ date: d.date, val: d.heartRate }));
    const stepsData = chartHistory.map(d => ({ date: d.date, steps: d.steps }));

    const StatCard = ({ title, value, unit, change, icon: Icon, colorClass }) => (
        <div className="card hover:-translate-y-1 transition-transform">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
                    <div className="flex items-baseline gap-1 mt-1">
                        <span className="text-3xl font-bold text-gray-800">{value}</span>
                        <span className="text-sm text-gray-400">{unit}</span>
                    </div>
                </div>
                <div className={`p-2.5 rounded-xl ${colorClass} bg-opacity-10`}>
                    <Icon className={`text-xl ${colorClass.replace('bg-', 'text-')}`} />
                </div>
            </div>
            <div className="flex items-center gap-2">
                {change ? (
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${change.startsWith('+') ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                        {change}
                    </span>
                ) : <span className="text-xs text-gray-400">vs Last week</span>}
                <span className="text-xs text-gray-400">vs Last Week</span>
            </div>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20 relative">

            {/* Top Controls */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Daily Wellness</h1>
                    <p className="text-gray-500 text-sm">Your health metrics for today</p>
                </div>
                <div className="flex items-center gap-3">
                    <button onClick={handleSync} disabled={syncing} className={`btn-primary flex items-center gap-2 ${syncing ? 'opacity-80' : ''}`}>
                        {syncing ? <FaMicrophone className="animate-pulse" /> : <FaPlus />}
                        {syncing ? 'Syncing...' : 'Sync Device'}
                    </button>
                    <button className="p-3 bg-white border border-gray-200 rounded-xl text-gray-600 hover:shadow-md transition-shadow">
                        <FaSearch />
                    </button>
                </div>
            </div>

            {alert && (
                <div className="bg-red-50 border border-red-100 text-red-700 px-6 py-4 rounded-2xl mb-8 flex items-center gap-4 animate-fade-in shadow-sm">
                    <div className="bg-red-100 p-2 rounded-full"><FaHeartbeat className="text-red-500" /></div>
                    <div>
                        <p className="font-semibold text-sm">Health Alert Detected</p>
                        <p className="text-sm opacity-90">{alert}</p>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column (Stats & Charts) */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Stats Row */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatCard
                            title="Cognitive Index"
                            value={latest.cognitiveIndex || 73}
                            unit="%"
                            change="+12%"
                            icon={FaHeartbeat}
                            colorClass="bg-emerald-500"
                        />
                        <StatCard
                            title="Speech Score"
                            value={latest.speechScore || 85}
                            unit="%"
                            change="-4%"
                            icon={FaMicrophone}
                            colorClass="bg-blue-500"
                        />
                        <StatCard
                            title="Sleep Quality"
                            value={latest.sleepHours}
                            unit="h"
                            change="+15m"
                            icon={FaBed}
                            colorClass="bg-indigo-500"
                        />
                    </div>

                    {/* Main Chart Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="card">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-semibold text-gray-800">Heart Rate</h3>
                                <button className="text-gray-400 hover:text-primary"><FaEllipsisH /></button>
                            </div>
                            <div className="h-48">
                                <HealthLineChart data={heartRateData} label="BPM" color="#10B981" />
                            </div>
                        </div>
                        <div className="card">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-semibold text-gray-800">Activity Log</h3>
                                <button className="text-gray-400 hover:text-primary"><FaEllipsisH /></button>
                            </div>
                            <div className="h-48">
                                <ActivityBarChart data={stepsData} />
                            </div>
                        </div>
                    </div>

                    {/* Recent Logs List */}
                    <div className="card">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-semibold text-gray-800">Lifestyle & Logs</h3>
                            <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-3 py-1 rounded-full">Today</span>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <tbody className="divide-y divide-gray-50">
                                    {healthData.slice(0, 4).map((log, i) => (
                                        <tr key={log._id} className="group hover:bg-gray-50 transition-colors">
                                            <td className="py-4 pl-2">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                                                    <span className="text-sm font-medium text-gray-700">{new Date(log.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                </div>
                                            </td>
                                            <td className="py-4 text-sm text-gray-600">
                                                Heart Rate: <span className="font-semibold text-gray-900">{log.heartRate} bpm</span>
                                            </td>
                                            <td className="py-4 text-sm text-gray-600">
                                                Steps: <span className="font-semibold text-gray-900">{log.steps}</span>
                                            </td>
                                            <td className="py-4">
                                                <span className={`text-xs font-semibold px-3 py-1 rounded-full 
                              ${log.activityLevel === 'High' ? 'bg-green-100 text-green-700' :
                                                        log.activityLevel === 'Moderate' ? 'bg-yellow-100 text-yellow-700' :
                                                            'bg-red-100 text-red-700'}`}>
                                                    {log.activityLevel}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Right Column (AI Assistant) */}
                <div className="space-y-8">
                    <div className="card bg-gradient-to-b from-white to-blue-50/50 border-blue-100 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 flex gap-2">
                            <button onClick={() => setShowChat(true)} className="p-2 bg-white rounded-full shadow-sm text-gray-400 hover:text-primary text-xs font-bold transition-transform hover:scale-105">Chat</button>
                            <button onClick={() => toast.info('Video call feature coming soon!')} className="p-2 bg-black text-white rounded-full shadow-sm text-xs font-bold transition-transform hover:scale-105">Video</button>
                        </div>

                        <div className="mt-8 text-center relative z-10">
                            <div className="w-24 h-24 mx-auto bg-white rounded-full p-1 shadow-soft mb-4">
                                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Gia&backgroundColor=c0aede" alt="AI Agent" className="w-full h-full rounded-full" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Meet Gia</h3>
                            <p className="text-sm text-gray-500 mb-6">Your Supportive AI Companion</p>

                            <div className="flex flex-wrap justify-center gap-2 mb-6">
                                <span onClick={() => toast.success('Checkup request sent to your provider.')} className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-600 hover:border-primary hover:text-primary cursor-pointer transition-colors">Request a checkup</span>
                                <span onClick={() => toast.info('Searching for local wellness groups...')} className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-600 hover:border-primary hover:text-primary cursor-pointer transition-colors">Find groups</span>
                                <span onClick={() => toast.error('Emergency services contacted (Simulation)')} className="px-3 py-1.5 bg-red-white border border-gray-200 rounded-lg text-xs font-medium text-gray-600 hover:border-red-500 hover:text-red-500 cursor-pointer transition-colors">Emergency</span>
                            </div>

                            <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 flex items-center justify-between">
                                <button className="p-2 hover:bg-gray-50 rounded-lg text-gray-400"><FaEllipsisH /></button>
                                <button className="p-2 hover:bg-gray-50 rounded-lg text-gray-400"><FaMicrophone /></button>
                                <button className="p-2 hover:bg-gray-50 rounded-lg text-gray-400"><FaVideo /></button>
                            </div>
                        </div>

                        {/* Decorative wave */}
                        <div className="absolute top-20 left-0 right-0 h-32 opacity-10 pointer-events-none">
                            <div className="w-full h-full bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 blur-3xl"></div>
                        </div>
                    </div>

                    <div className="card">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-semibold text-gray-800">Schedule</h3>
                            <button onClick={() => setShowScheduleModal(true)} className="text-primary text-sm font-medium hover:underline">+ Add</button>
                        </div>
                        <div className="space-y-4">
                            <div className="flex gap-4 items-start pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                                <span className="text-xs font-bold text-gray-400 mt-1">08:00 AM</span>
                                <div>
                                    <p className="text-sm font-semibold text-gray-800">Morning Routine</p>
                                    <p className="text-xs text-gray-500">Daily living • On Schedule</p>
                                </div>
                            </div>
                            <div className="flex gap-4 items-start pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                                <span className="text-xs font-bold text-gray-400 mt-1">08:30 AM</span>
                                <div>
                                    <p className="text-sm font-semibold text-gray-800">Medications</p>
                                    <p className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-md inline-block mt-1">Taken</p>
                                </div>
                            </div>
                            <div className="flex gap-4 items-start">
                                <span className="text-xs font-bold text-gray-400 mt-1">06:00 PM</span>
                                <div>
                                    <p className="text-sm font-semibold text-gray-800">Relaxation Exercise</p>
                                    <p className="text-xs text-gray-500">Mindfulness</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Chat Modal */}
            {showChat && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden animate-fade-in flex flex-col max-h-[600px]">
                        <div className="bg-primary p-4 flex justify-between items-center text-white">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                                    <FaComments />
                                </div>
                                <span className="font-semibold">Chat with Gia</span>
                            </div>
                            <button onClick={() => setShowChat(false)} className="text-white/80 hover:text-white"><FaTimes /></button>
                        </div>
                        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50">
                            {chatHistory.map((msg, i) => (
                                <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${msg.sender === 'user' ? 'bg-primary text-white rounded-br-none' : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'
                                        }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-gray-100 flex gap-2">
                            <input
                                type="text"
                                value={chatMessage}
                                onChange={(e) => setChatMessage(e.target.value)}
                                placeholder="Type a message..."
                                className="flex-1 input-field py-2"
                                autoFocus
                            />
                            <button type="submit" className="p-2 bg-primary text-white rounded-lg hover:bg-blue-600"><FaPlus className="rotate-90" /></button>
                        </form>
                    </div>
                </div>
            )}

            {/* Schedule Modal */}
            {showScheduleModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-sm rounded-2xl shadow-xl p-6 animate-fade-in">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-gray-800">Add Schedule Item</h3>
                            <button onClick={() => setShowScheduleModal(false)} className="text-gray-400 hover:text-gray-600"><FaTimes /></button>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                                <input type="text" className="input-field" placeholder="e.g., Evening Walk" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                                <input type="time" className="input-field" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                <select className="input-field">
                                    <option>Daily Living</option>
                                    <option>Medication</option>
                                    <option>Exercise</option>
                                    <option>Social</option>
                                </select>
                            </div>
                            <button onClick={() => { setShowScheduleModal(false); toast.success('Schedule item added'); }} className="w-full btn-primary mt-2">
                                Save Item
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Dashboard;
