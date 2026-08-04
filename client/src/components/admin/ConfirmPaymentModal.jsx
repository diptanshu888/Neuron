import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "../../api/axios";

const ConfirmPaymentModal = ({
    payout,
    payouts,
    setPayouts,
    onClose,
}) => {

    const [loading, setLoading] = useState(false);

    if (!payout) return null;

    const handleConfirm = async () => {

        setLoading(true);

        try {

            const response = await api.patch(`/admin/pay-author/${payout.authorId}`);

            toast.success(response.data.message);

            setPayouts(
                payouts.filter(
                    (item) => item.authorId !== payout.authorId
                )
            );

            onClose();

        }
        catch (err) {

            console.error(err.response);

            toast.error(
                err.response?.data?.message || "Something went wrong"
            );

        }
        finally {

            setLoading(false);

        }

    };

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

            <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">

                <div className="border-b px-6 py-4">

                    <h2 className="text-xl font-semibold">
                        Confirm Payment
                    </h2>

                </div>

                <div className="p-6">

                    <p className="text-gray-600">

                        Have you transferred

                        <span className="font-semibold text-green-600">
                            {" "}&#8377;{payout.totalAmount}{" "}
                        </span>

                        to

                        <span className="font-semibold">
                            {payout.authorName}
                        </span>

                        ?

                    </p>

                    <div className="mt-8 flex justify-end gap-3">

                        <button
                            onClick={onClose}
                            className="rounded-lg border px-5 py-2 hover:bg-gray-100"
                        >
                            Cancel
                        </button>

                        <button
                            disabled={loading}
                            onClick={handleConfirm}
                            className="rounded-lg bg-black px-5 py-2 text-white hover:bg-gray-800 disabled:opacity-60"
                        >
                            {
                                loading
                                    ? "Processing..."
                                    : "Confirm"
                            }
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default ConfirmPaymentModal;