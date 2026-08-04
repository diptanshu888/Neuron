import {
    Clock3,
    Wallet,
    BookOpen,
    IndianRupee
} from "lucide-react";

const DashboardCards = ({ dashboard }) => {

    const cards = [

        {
            title: "Pending Reviews",
            value: dashboard.pendingReviews,
            icon: Clock3,
            color: "bg-yellow-100 text-yellow-700"
        },

        {
            title: "Pending Payments",
            value: dashboard.pendingPayments,
            icon: Wallet,
            color: "bg-red-100 text-red-700"
        },

        {
            title: "Approved Notes",
            value: dashboard.approvedNotes,
            icon: BookOpen,
            color: "bg-green-100 text-green-700"
        },

        {
            title: "Total Sales",
            value: `\u20B9${dashboard.totalSales}`,
            icon: IndianRupee,
            color: "bg-blue-100 text-blue-700"
        }

    ];

    return (

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

            {

                cards.map((card) => {

                    const Icon = card.icon;

                    return (

                        <div
                            key={card.title}
                            className="bg-white rounded-2xl shadow-md p-6 border hover:shadow-xl transition duration-300"
                        >

                            <div className="flex justify-between items-center">

                                <div>

                                    <p className="text-gray-500 font-medium">

                                        {card.title}

                                    </p>

                                    <h2 className="text-4xl font-bold mt-4">

                                        {card.value}

                                    </h2>

                                </div>

                                <div
                                    className={`w-14 h-14 rounded-xl flex items-center justify-center ${card.color}`}
                                >

                                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />

                                </div>

                            </div>

                        </div>

                    );

                })

            }

        </div>

    );

};

export default DashboardCards;