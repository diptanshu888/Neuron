import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../../api/axios";

import PendingPaymentsTable from "../../components/admin/PendingPaymentsTable";
import BankDetailsModal from "../../components/admin/BankDetailsModal";
import ConfirmPaymentModal from "../../components/admin/ConfirmPaymentModal";

const PendingPayments = () => {

    const [payouts, setPayouts] = useState([]);
    const [loading, setLoading] = useState(true);

    const [selectedPayout, setSelectedPayout] = useState(null);

    const [showBankModal, setShowBankModal] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);

    const fetchPendingPayments = async () => {

        try {

            const response = await api.get("/admin/pending-payouts");

            setPayouts(response.data.payouts);

        }
        catch (err) {
            console.error(err.response?.data);
            toast.error(err.response?.data?.message);

        }
        finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchPendingPayments();

    }, []);

    if (loading)
        return <div>Loading...</div>;

    return (

        <>

            <PendingPaymentsTable
                payouts={payouts}
                openBankModal={(payout) => {
                    setSelectedPayout(payout);
                    setShowBankModal(true);
                }}
                openConfirmModal={(payout) => {
                    setSelectedPayout(payout);
                    setShowConfirmModal(true);
                }}
            />

            {
                showBankModal &&

                <BankDetailsModal
                    bankDetails={selectedPayout.bankDetails}
                    onClose={() => setShowBankModal(false)}
                />

            }

            {
                showConfirmModal &&

                <ConfirmPaymentModal
                    payout={selectedPayout}
                    payouts={payouts}
                    setPayouts={setPayouts}
                    onClose={() => setShowConfirmModal(false)}
                />

            }

        </>

    );

};

export default PendingPayments;