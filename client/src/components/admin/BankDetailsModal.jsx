import { assets } from "../../assets/assets";

const BankDetailsModal = ({ bankDetails, onClose }) => {

    if (!bankDetails) return null;

    const bank = bankDetails;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

            <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">

                <div className="flex items-center justify-between border-b px-6 py-4">

                    <h2 className="text-xl font-semibold">
                        Bank Details
                    </h2>

                    <img src={assets.cross_icon}
                        onClick={onClose}
                        className="text-2xl text-gray-500 hover:text-black"
                    />

                </div>

                <div className="space-y-4 p-6">

                    <div>
                        <p className="text-sm text-gray-500">Account Holder</p>
                        <p className="font-medium">{bank.accountHolderName}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Bank</p>
                        <p className="font-medium">{bank.bankName}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Account Number</p>
                        <p className="font-medium">{bank.accountNumber}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">IFSC</p>
                        <p className="font-medium">{bank.ifscCode}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">UPI</p>
                        <p className="font-medium">
                            {bank.upiId || "Not Provided"}
                        </p>
                    </div>

                </div>

            </div>

        </div>
    );

};

export default BankDetailsModal;