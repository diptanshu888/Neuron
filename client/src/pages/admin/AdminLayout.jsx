import { useState } from "react";
import { Outlet } from "react-router-dom";
import { X } from "lucide-react"; 

import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminNavbar from "../../components/admin/AdminNavbar";
import AdminMenu from "../../components/admin/AdminMenu";

const AdminLayout = () => {

    const [open, setOpen] = useState(false);

    return (

        <div className="flex min-h-screen w-full md:bg-gray-100">

            {/*Desktop Sidebar*/}

            <div className="hidden lg:block">

                <AdminSidebar />

            </div>

            {/*Mobile Drawer*/}

            {
                open && (

                    <div className="fixed inset-0 z-50 lg:hidden">

                        {/* Dark Overlay */}

                        <div
                            onClick={() => setOpen(false)}
                            className="absolute inset-0 bg-black/40"
                        />

                        {/* Drawer */}

                        <div className="relative w-64 h-screen bg-white shadow-xl flex flex-col">

                            {/* Drawer Header */}

                            <div className="h-16 flex items-center justify-between px-6 border-b">

                                <h1 className="text-xl font-bold">
                                    Neuron
                                </h1>

                                <button
                                    onClick={() => setOpen(false)}
                                    className="text-2xl"
                                >
                                    <X size={24} />
                                </button>

                            </div>

                            {/* Drawer Menu */}

                            <div className="flex-1 overflow-y-auto p-4">

                                <AdminMenu setOpen={setOpen} />

                            </div>

                        </div>

                    </div>

                )
            }

            {/*Right Section*/}

            <div className="flex-1 flex flex-col ">

                <AdminNavbar setOpen={setOpen} />

                <main className="flex-1  sm:p-8 overflow-y-auto ">

                    <Outlet />

                </main>

            </div>

        </div>

    );

};

export default AdminLayout;