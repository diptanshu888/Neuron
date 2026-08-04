import React, { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { api } from "../../api/axios";
import { AppContext } from "../../context/AppContext";

const AddBankDetails = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const { setUser } = useContext(AppContext);

    const [accountHolderName, setAccountHolderName] = useState("");
    const [bankName, setBankName] = useState("");
    const [accountNumber, setAccountNumber] = useState("");
    const [confirmAccountNumber, setConfirmAccountNumber] = useState("");
    const [ifscCode, setIfscCode] = useState("");
    const [upiId, setUpiId] = useState("");

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState({});

    const clearError = (field) => {
        setError((prev) => ({
            ...prev,
            [field]: "",
        }));
    };


    const handleSubmission = async (e) => {
        e.preventDefault();

        let newError = {};

        if (!accountHolderName.trim())
            newError.accountHolderName = "Account holder name is required";

        if (!bankName.trim())
            newError.bankName = "Bank name is required";

        if (!accountNumber.trim())
            newError.accountNumber = "Account number is required";
        if (accountNumber.trim() && accountNumber.trim() !== confirmAccountNumber.trim())
            newError.confirmAccountNumber = "Account numbers doesnt match"
        if (accountNumber.length < 8 || accountNumber.length > 18)
            newError.accountNumber = "Enter a valid account number";


        const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;

        if (!ifscRegex.test(ifscCode))
            newError.ifscCode = "Invalid IFSC Code";

        if (Object.keys(newError).length > 0) {
            setError(newError);
            return;
        }

        setSaving(true);

        try {
            await api.post("/auth/add-bank-details", {
                accountHolderName: accountHolderName.trim(),
                bankName: bankName.trim(),
                accountNumber: accountNumber.trim(),
                ifscCode: ifscCode.trim().toUpperCase(),
                upiId: upiId.trim(),
            });

            setAccountHolderName("");
            setAccountNumber("");
            setBankName("");
            setConfirmAccountNumber("");
            setIfscCode("");
            setUpiId("");

            toast.success("Bank details added successfully");

            setUser((prev) => ({
                ...prev,
                bankStatus: true,
            }));

            const from = location.state?.from || "/";
            navigate(from);
        } catch (err) {
            console.error(err.response);
            toast.error(err.response?.data?.message || "Something went wrong");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-4 py-10">
            <form
                onSubmit={handleSubmission}
                className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-200 p-8"
            >
                <h1 className="text-3xl font-bold text-center mb-8">
                    Add Bank Details
                </h1>

                {/* Account Holder Name */}
                <div className="mb-5">
                    <label className="block mb-2 font-semibold">
                        Account Holder Name
                    </label>

                    <input
                        type="text"
                        required
                        value={accountHolderName}
                        onChange={(e) => {
                            setAccountHolderName(e.target.value);
                            clearError("accountHolderName");
                        }}
                        className="w-full border rounded-lg px-4 py-3"
                        placeholder="John Doe"
                    />

                    {error.accountHolderName && (
                        <p className="text-red-600 text-sm mt-2">
                            {error.accountHolderName}
                        </p>
                    )}
                </div>

                {/* Bank Name */}
                <div className="mb-5">
                    <label className="block mb-2 font-semibold">
                        Bank Name
                    </label>

                    <input
                        type="text"
                        required
                        value={bankName}
                        onChange={(e) => {
                            setBankName(e.target.value);
                            clearError("bankName");
                        }}
                        className="w-full border rounded-lg px-4 py-3"
                        placeholder="State Bank of India"
                    />

                    {error.bankName && (
                        <p className="text-red-600 text-sm mt-2">
                            {error.bankName}
                        </p>
                    )}
                </div>

                {/* Account Number */}
                <div className="mb-5">
                    <label className="block mb-2 font-semibold">
                        Account Number
                    </label>

                    <input
                        inputMode="numeric"
                        required
                        value={accountNumber}
                        onChange={(e) => {
                            setAccountNumber(e.target.value);
                            clearError("accountNumber");
                            clearError("confirmAccountNumber")
                        }}
                        className="w-full border rounded-lg px-4 py-3"
                        placeholder="123456789012"
                    />

                    {error.accountNumber && (
                        <p className="text-red-600 text-sm mt-2">
                            {error.accountNumber}
                        </p>
                    )}
                </div>




                {/* Confirm Account Number */}
                <div className="mb-5">
                    <label className="block mb-2 font-semibold">
                        Confirm Account Number
                    </label>

                    <input
                        inputMode="numeric"
                        required
                        value={confirmAccountNumber}
                        onChange={(e) => {
                            setConfirmAccountNumber(e.target.value);
                            clearError("confirmAccountNumber");
                            clearError("accountNumber");
                        }}
                        className="w-full border rounded-lg px-4 py-3"
                        placeholder="123456789012"
                    />

                    {error.confirmAccountNumber && (
                        <p className="text-red-600 text-sm mt-2">
                            {error.confirmAccountNumber}
                        </p>
                    )}
                </div>



                {/* IFSC */}
                <div className="mb-5">
                    <label className="block mb-2 font-semibold">
                        IFSC Code
                    </label>

                    <input
                        type="text"
                        required
                        value={ifscCode}
                        onChange={(e) => {
                            setIfscCode(e.target.value.toUpperCase());
                            clearError("ifscCode");
                        }}
                        className="w-full border rounded-lg px-4 py-3"
                        placeholder="SBIN0001234"
                    />

                    {error.ifscCode && (
                        <p className="text-red-600 text-sm mt-2">
                            {error.ifscCode}
                        </p>
                    )}
                </div>

                {/* UPI */}
                <div className="mb-8">
                    <label className="block mb-2 font-semibold">
                        UPI ID (Optional)
                    </label>

                    <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="w-full border rounded-lg px-4 py-3"
                        placeholder="username@oksbi"
                    />
                </div>

                <button
                    disabled={saving}
                    className="w-full bg-black text-white rounded-lg py-3 font-semibold hover:bg-gray-800 transition disabled:opacity-60"
                >
                    {saving ? "Saving..." : "Save Bank Details"}
                </button>
            </form>
        </div>
    );
};

export default AddBankDetails;