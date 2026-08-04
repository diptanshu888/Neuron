import {
    BookOpen,
    CircleCheck,
    Clock3,
    CircleX,
    Wallet,
    Landmark
} from "lucide-react";

import StatCard from "./StatCard";

const StatisticsSection = ({ stats }) => {

    return (

        <section>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Overview
            </h2>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                <StatCard
                    title="Notes Uploaded"
                    value={stats.uploadCount}
                    icon={<BookOpen className="w-5 h-5 md:w-7 md:h-7" />}
                    color="bg-blue-600"
                />

                <StatCard
                    title="Approved Notes"
                    value={stats.approvedCount}
                    icon={<CircleCheck className="w-5 h-5 md:w-7 md:h-7" />}
                    color="bg-green-600"
                />

                <StatCard
                    title="Pending Notes"
                    value={stats.pendingCount}
                    icon={<Clock3 className="w-5 h-5 md:w-7 md:h-7" />}
                    color="bg-yellow-500"
                />

                <StatCard
                    title="Rejected Notes"
                    value={stats.rejectedCount}
                    icon={<CircleX className="w-5 h-5 md:w-7 md:h-7" />}
                    color="bg-red-500"
                />

                <StatCard
                    title="Total Earnings"
                    value={`₹${stats.totalEarnings}`}
                    icon={<Wallet className="w-5 h-5 md:w-7 md:h-7" />}
                    color="bg-emerald-600"
                />

                <StatCard
                    title="Pending Payout"
                    value={`₹${stats.pendingPayout}`}
                    icon={<Landmark className="w-5 h-5 md:w-7 md:h-7" />}
                    color="bg-violet-600"
                />

            </div>

        </section>

    );
};

export default StatisticsSection;