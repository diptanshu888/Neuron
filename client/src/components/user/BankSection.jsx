import { Pencil } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BankSection = ({ bankDetails,onEdit }) => {

    const navigate=useNavigate();

    const maskAccountNumber = (accountNumber) => {
        if (!accountNumber) return "";

        return (
            "*".repeat(Math.max(accountNumber.length - 4, 0)) +
            accountNumber.slice(-4)
        );
    };

    if (!bankDetails) {
        return (
            <section className="bg-white rounded-2xl border shadow-sm p-5 md:p-8">

                <div className="flex items-center gap-3 mb-6">

                    <div>

                        <h2 className="text-xl md:text-2xl font-bold">
                            Bank Details
                        </h2>

                        <p className="text-sm md:text-base text-gray-500">
                            Receive your earnings directly to your bank account.
                        </p>

                    </div>

                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 md:p-10 text-center">

                    <p className="text-gray-500">
                        You haven't added your bank details yet.
                    </p>

                    <button
                        onClick={()=>{navigate("/user/add-bank-details")}}
                        className="mt-6 w-full sm:w-auto bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition">

                        Add Bank Details
                    </button>

                </div>

            </section>
        );
    }

    return (

        <section className="bg-white rounded-2xl border shadow-sm p-5 md:p-8">

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

                <div className="flex items-center gap-3">

                    <div>

                        <h2 className="text-xl md:text-2xl font-bold">
                            Bank Details
                        </h2>

                        <p className="text-sm md:text-base text-gray-500">
                            Your payout account information
                        </p>

                    </div>

                </div>

                <button onClick={onEdit} className="flex items-center justify-center gap-2 w-full md:w-auto bg-black text-white px-5 py-3 rounded-xl hover:bg-gray-800 transition">

                    <Pencil className="w-4 h-4" />

                    Edit

                </button>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div>

                    <p className="text-sm text-gray-500">
                        Account Holder
                    </p>

                    <h3 className="mt-2 text-base md:text-lg font-semibold wrap-break-word">
                        {bankDetails.accountHolderName}
                    </h3>

                </div>

                <div>

                    <p className="text-sm text-gray-500">
                        Bank
                    </p>

                    <h3 className="mt-2 text-base md:text-lg font-semibold wrap-break-word">
                        {bankDetails.bankName}
                    </h3>

                </div>

                <div>

                    <p className="text-sm text-gray-500">
                        Account Number
                    </p>

                    <h3 className="mt-2 text-base md:text-lg font-semibold tracking-wider break-all">
                        {maskAccountNumber(bankDetails.accountNumber)}
                    </h3>

                </div>

                <div>

                    <p className="text-sm text-gray-500">
                        IFSC Code
                    </p>

                    <h3 className="mt-2 text-base md:text-lg font-semibold break-all">
                        {bankDetails.ifscCode}
                    </h3>

                </div>

                <div className="md:col-span-2">

                    <p className="text-sm text-gray-500">
                        UPI ID
                    </p>

                    <h3 className="mt-2 text-base md:text-lg font-semibold break-all">
                        {bankDetails.upiId || "Not Added"}
                    </h3>

                </div>

            </div>

        </section>

    );
};

export default BankSection;