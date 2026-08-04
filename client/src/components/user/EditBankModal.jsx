import { useState } from "react";
import { api } from "../../api/axios";
import toast from "react-hot-toast";

const EditBankModal = ({ bankDetails, setProfile, onClose }) => {
    const [accountHolderName, setAccountHolderName] = useState(
        bankDetails.accountHolderName || ""
    );
    const [bankName, setBankName] = useState(
        bankDetails.bankName || ""
    );
    const [accountNumber, setAccountNumber] = useState(
        bankDetails.accountNumber || ""
    );
    const [ifscCode, setIfscCode] = useState(
        bankDetails.ifscCode || ""
    );
    const [upiId, setUpiId] = useState(
        bankDetails.upiId || ""
    );

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !accountHolderName.trim() ||
            !bankName.trim() ||
            !accountNumber.trim() ||
            !ifscCode.trim()
        ) {
            toast.error("Please fill all mandatory fields.");
            return;
        }

        try {
            setLoading(true);

            const response = await api.patch("/auth/bank-details", {
                accountHolderName,
                bankName,
                accountNumber,
                ifscCode,
                upiId,
            });

            setProfile((prev) => ({
                ...prev,
                bankdetails: response.data.bankDetails,
            }));

            toast.success(response.data.message);

            onClose();
        } catch (err) {
            console.error(err.response);

            toast.error(
                err.response?.data?.message ||
                "Unable to update bank details."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

            <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl">

                <div className="border-b px-6 py-5">

                    <h2 className="text-2xl font-bold">
                        Edit Bank Details
                    </h2>

                    <p className="mt-1 text-gray-500">
                        Update your payout information.
                    </p>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="p-6 space-y-5"
                >

                    <div>

                        <label className="block text-sm font-medium mb-2">
                            Account Holder Name
                        </label>

                        <input
                            type="text"
                            value={accountHolderName}
                            onChange={(e) =>
                                setAccountHolderName(e.target.value)
                            }
                            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-black"
                        />

                    </div>

                    <div>

                        <label className="block text-sm font-medium mb-2">
                            Bank Name <span className="text-red-500">*</span>
                        </label>

                        <input
                            type="text"
                            value={bankName}
                            onChange={(e) =>
                                setBankName(e.target.value)
                            }
                            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-black"
                        />

                    </div>

                    <div>

                        <label className="block text-sm font-medium mb-2">
                            Account Number <span className="text-red-500">*</span>
                        </label>

                        <input
                            type="text"
                            value={accountNumber}
                            onChange={(e) =>
                                setAccountNumber(e.target.value)
                            }
                            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-black"
                        />

                    </div>

                    <div>

                        <label className="block text-sm font-medium mb-2">
                            IFSC Code <span className="text-red-500">*</span>
                        </label>

                        <input
                            type="text"
                            value={ifscCode}
                            onChange={(e) =>
                                setIfscCode(e.target.value.toUpperCase())
                            }
                            className="w-full rounded-xl border px-4 py-3 uppercase outline-none focus:border-black"
                        />

                    </div>

                    <div>

                        <label className="block text-sm font-medium mb-2">
                            UPI ID <span className="text-gray-400">(Optional)</span>
                        </label>

                        <input
                            type="text"
                            value={upiId}
                            onChange={(e) =>
                                setUpiId(e.target.value)
                            }
                            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-black"
                        />

                    </div>

                    <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-3">

                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl border px-6 py-3 hover:bg-gray-100 transition"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="rounded-xl bg-black px-6 py-3 text-white hover:bg-gray-800 transition disabled:opacity-60"
                        >
                            {loading ? "Saving..." : "Save Changes"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
};

export default EditBankModal;