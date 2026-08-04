import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    NotebookPen,
    BadgeCheck,
    CircleX,
    Wallet,
} from "lucide-react";

const AdminMenu = ({ setOpen }) => {

    const closeDrawer = () => {
        if (setOpen) setOpen(false);
    };

    const linkClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
            isActive
                ? "bg-black text-white"
                : "text-gray-700 hover:bg-gray-100"
        }`;

    return (
        <nav className="space-y-2">

            <NavLink
                to="/admin"
                end
                onClick={closeDrawer}
                className={linkClass}
            >
                <LayoutDashboard size={20}/>
                Dashboard
            </NavLink>

            <NavLink
                to="/admin/reviews/pending"
                onClick={closeDrawer}
                className={linkClass}
            >
                <NotebookPen size={20}/>
                Pending Reviews
            </NavLink>

            {/* <NavLink
                to="/admin/notes/approved"
                onClick={closeDrawer}
                className={linkClass}
            >
                <BadgeCheck size={20}/>
                Approved Notes
            </NavLink>

            <NavLink
                to="/admin/notes/rejected"
                onClick={closeDrawer}
                className={linkClass}
            >
                <CircleX size={20}/>
                Rejected Notes
            </NavLink> */}

            <NavLink
                to="/admin/payments/pending"
                onClick={closeDrawer}
                className={linkClass}
            >
                <Wallet size={20}/>
                Pending Payments
            </NavLink>

        </nav>
    );
};

export default AdminMenu;