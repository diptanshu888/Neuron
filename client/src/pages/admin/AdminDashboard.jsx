import { useEffect, useState } from "react";
import { api } from "../../api/axios";
import DashboardCards from "../../components/admin/DashboardCards";

const AdminDashboard = () => {

    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                const response = await api.get("/admin/dashboard");

                setDashboard(response.data.dashboard);

            }
            catch (err) {

                console.error(err);

            }
            finally {

                setLoading(false);

            }

        };

        fetchDashboard();

    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[70vh]">

                <h1 className="text-3xl font-semibold text-gray-500">
                    Loading Dashboard...
                </h1>

            </div>
        );
    }

    if (!dashboard) {
        return (
            <div>
                Failed to load dashboard.
            </div>
        );
    }

    return (

        <div className="space-y-10">

            <div>

                <h1 className="text-4xl font-bold">
                    Dashboard
                </h1>

                <p className="text-gray-500 mt-2">
                    Welcome back Admin
                </p>

            </div>

            <DashboardCards dashboard={dashboard} />

        </div>

    );

};

export default AdminDashboard;