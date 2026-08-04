import { Menu, LogOut } from "lucide-react";
import { api } from '../../api/axios'
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { NavLink } from "react-router-dom";

const AdminNavbar = ({ setOpen }) => {
    const { setUser } = useContext(AppContext);
    const navigate = useNavigate();
    const handleLogout = async () => {
        try {
            const user = await api.post('/auth/logout');
            setUser(null);
            navigate("/", { replace: true });

            toast.success("Admin logged out successfully");
        }
        catch (err) {
            console.error(err.response);
            toast.error(err.response?.data?.message || "Logout failed");
        }

    }

    return (
        <header className="h-16 bg-white border-b shadow-sm flex items-center justify-between px-2 md:px-6">

            {/* Left */}

            <div className="flex items-center gap-2 md:gap-4">

                {/* Mobile Menu Button */}

                <button
                    onClick={() => setOpen(true)}
                    className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition"
                >
                    <Menu size={24} />
                </button>

                <h1 className="text-sm font-semibold md:text-2xl md:font-bold">
                    Admin Dashboard
                </h1>

            </div>

            {/* Right */}

            {/* Right */}

            <div className="flex items-center gap-3">

                <NavLink
                    to="/"
                    className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-100 transition"
                >
                    Marketplace
                </NavLink>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 transition font-medium"
                >
                    <LogOut size={18} />
                    Logout
                </button>

            </div>

        </header>
    );
};

export default AdminNavbar;