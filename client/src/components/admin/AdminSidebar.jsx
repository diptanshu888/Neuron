import AdminMenu from "./AdminMenu";

const AdminSidebar = () => {
    return (
        <aside className="w-64 h-screen bg-white border-r shadow-sm flex flex-col">

            {/* Logo */}

            <div className="h-16 flex items-center px-6 border-b">

                <h1 className="text-2xl font-bold tracking-wide">
                    Neuron
                </h1>

            </div>

            {/* Navigation */}

            <div className="flex-1 overflow-y-auto p-4">

                <AdminMenu />

            </div>

        </aside>
    );
};

export default AdminSidebar;