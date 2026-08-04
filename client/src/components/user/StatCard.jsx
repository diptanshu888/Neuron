const StatCard = ({ title, value, icon, color }) => {
    return (
        <div className="bg-white rounded-2xl border shadow-sm p-6 hover:shadow-md transition">

            <div className="flex items-center justify-between">

                <div>

                    <p className="text-sm text-gray-500">
                        {title}
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-gray-900">
                        {value}
                    </h2>

                </div>

                <div className={`${color} p-4 rounded-xl text-white`}>
                    {icon}
                </div>

            </div>

        </div>
    );
};

export default StatCard;