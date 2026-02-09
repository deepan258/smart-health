import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaHeartbeat, FaSignOutAlt, FaUserCircle, FaBell } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path ? 'nav-link-active' : 'nav-link';

    return (
        <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">

                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 p-2 rounded-xl">
                            <FaHeartbeat className="text-2xl text-primary" />
                        </div>
                        <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-700 tracking-tight">
                            SerenIQ
                        </Link>
                    </div>

                    {/* Navigation - Centered (Only if logged in) */}
                    {user && (
                        <div className="hidden md:flex items-center gap-8">
                            <Link to="/" className={isActive('/')}>Dashboard</Link>
                            <Link to="/care-plan" className={isActive('/care-plan')}>Care Plan</Link>
                            <Link to="/community" className={isActive('/community')}>Community</Link>
                            <Link to="/bmi-calculator" className={isActive('/bmi-calculator')}>BMI Tool</Link>
                        </div>
                    )}

                    {/* Right Side */}
                    <div className="flex items-center gap-5">
                        {user ? (
                            <>
                                <button
                                    onClick={() => toast.info("No new notifications")}
                                    className="relative p-2 text-gray-400 hover:text-primary transition-colors"
                                >
                                    <FaBell className="text-xl" />
                                    <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                                </button>

                                <div className="h-8 w-[1px] bg-gray-200"></div>

                                <Link to="/profile" className="flex items-center gap-3 pl-2 hover:bg-gray-50 p-1 rounded-lg transition-colors">
                                    <div className="text-right hidden sm:block">
                                        <p className="text-sm font-semibold text-gray-900 leading-none">Hello, {user.name.split(' ')[0]}</p>
                                        <p className="text-xs text-gray-500 mt-1">Checked in today</p>
                                    </div>
                                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center border-2 border-white shadow-sm overflow-hidden">
                                        <FaUserCircle className="text-3xl text-primary/50" />
                                    </div>
                                </Link>

                                <button
                                    onClick={handleLogout}
                                    className="p-2 text-gray-400 hover:text-red-500 transition-colors bg-gray-50 rounded-lg hover:bg-red-50"
                                    title="Logout"
                                >
                                    <FaSignOutAlt />
                                </button>
                            </>
                        ) : (
                            <div className="flex gap-4">
                                <Link to="/login" className="text-gray-600 hover:text-primary font-medium px-4 py-2 transition-colors">Log in</Link>
                                <Link to="/register" className="btn-primary">Get Started</Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
