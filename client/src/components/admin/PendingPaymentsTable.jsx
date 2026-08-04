const PendingPaymentsTable = ({
    payouts = [],
    openBankModal,
    openConfirmModal,
}) => {

    if (payouts.length === 0) {

        return (

            <div className="mt-10 rounded-xl border bg-white p-10 text-center shadow-sm">

                <h2 className="text-2xl font-semibold">
                    No Pending Payments 
                </h2>

            </div>

        );

    }

    return (

        <div className="mt-8 overflow-hidden rounded-2xl border bg-white shadow-sm">

            <table className="min-w-full">

                <thead className="bg-gray-100">

                    <tr>

                        <th className="px-6 py-4 text-left">
                            Author
                        </th>

                        <th className="text-center">
                            Sales
                        </th>

                        <th className="text-center">
                            Amount
                        </th>

                        <th className="text-center">
                            Bank Details
                        </th>

                        <th className="text-center">
                            Action
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {

                        payouts.map((payout) => (

                            <tr
                                key={payout.authorId}
                                className="border-t hover:bg-gray-50"
                            >

                                <td className="px-6 py-5">

                                    <p className="font-semibold">
                                        {payout.authorName}
                                    </p>

                                    <p className="text-sm text-gray-500">
                                        {payout.email}
                                    </p>

                                </td>

                                <td className="text-center">

                                    {payout.purchaseCount}

                                </td>

                                <td className="text-center font-semibold text-green-600">

                                    ₹{payout.totalAmount}

                                </td>

                                <td className="text-center">

                                    <button
                                        onClick={() => openBankModal(payout)}
                                        className="rounded-lg border px-4 py-2 hover:bg-gray-100"
                                    >
                                        View
                                    </button>

                                </td>

                                <td className="text-center">

                                    <button
                                        onClick={() => openConfirmModal(payout)}
                                        className="rounded-lg bg-black px-5 py-2 text-white hover:bg-gray-800"
                                    >
                                        Mark Paid
                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

};

export default PendingPaymentsTable;