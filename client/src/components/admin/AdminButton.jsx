import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "../../api/axios";
import { useNavigate } from "react-router-dom";

const AdminButton = ({ note }) => {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [showRejectModal, setShowRejectModal] = useState(false);
    const [reason, setReason] = useState("");

    const handleViewPdf = async () => {
        try {
            const res = await api.get(`/admin/view/${note.id}`);

            window.open(res.data.signedUrl, "_blank", "noopener,noreferrer");
        } catch (err) {
            toast.error("Unable to open PDF");
        }
    };

    const handleApprove = async () => {

        setLoading(true);

        try {

            const response = await api.patch(`/admin/approve/${note.id}`);

            toast.success("Note Approved");
            navigate("/admin/reviews/pending");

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

    const handleReject = async () => {

        if (reason.trim() === "") {

            toast.error("Please provide a rejection reason.");

            return;

        }

        setLoading(true);

        try {

            const response = await api.patch(`/admin/reject/${note.id}`, {
                reason,
            });

            toast.success("Note rejected");

            setReason("");
            setShowRejectModal(false);
            navigate("/admin/reviews/pending");

        }
        catch (err) {

            console.error(err);

            toast.error(
                err.response?.data?.message || "Something went wrong"
            );

        }
        finally {

            setLoading(false);

        }

    };

    return (

        note.status === 'PENDING' ?
            (
                <>

                    <div className="mt-12 rounded-2xl border border-gray-200 bg-white shadow-sm">

                        <div className="border-b px-6 py-4">

                            <h2 className="text-xl font-semibold">
                                Admin Review
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Review this note before publishing.
                            </p>

                        </div>

                        <div className="flex flex-col gap-4 p-6">

                            <button
                                onClick={handleViewPdf}
                                className="w-full rounded-xl border border-none bg-black text-white py-4 font-semibold hover:bg-gray-600"
                            >
                                View PDF
                            </button>

                            <div className="grid gap-4 sm:grid-cols-2">

                                <button
                                    disabled={loading}
                                    onClick={handleApprove}
                                    className="rounded-xl bg-green-600 py-4 text-white font-semibold hover:bg-green-700 disabled:opacity-60"
                                >
                                    {
                                        loading
                                            ? "Approving..."
                                            : "Approve Note"
                                    }
                                </button>

                                <button
                                    onClick={() => setShowRejectModal(true)}
                                    className="rounded-xl border border-red-500 bg-red-50 py-4 text-red-700 font-semibold hover:bg-red-100"
                                >
                                    Reject Note
                                </button>

                            </div>

                        </div>

                    </div>

                    {/* Reject Modal */}

                    {

                        showRejectModal && (

                            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

                                <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">

                                    <h2 className="text-2xl font-semibold">
                                        Reject Note
                                    </h2>

                                    <p className="mt-2 text-gray-500">
                                        Tell the author why this note was rejected.
                                    </p>

                                    <textarea
                                        rows={5}
                                        value={reason}
                                        onChange={(e) => setReason(e.target.value)}
                                        className="mt-5 w-full rounded-lg border p-3 outline-none focus:border-black"
                                        placeholder="Write the rejection reason..."
                                    />

                                    <div className="mt-6 flex justify-end gap-3">

                                        <button
                                            onClick={() => {

                                                setShowRejectModal(false);
                                                setReason("");

                                            }}
                                            className="rounded-lg border px-5 py-2 hover:bg-gray-100"
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            disabled={loading}
                                            onClick={handleReject}
                                            className="rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700 disabled:opacity-60"
                                        >
                                            {
                                                loading
                                                    ? "Rejecting..."
                                                    : "Reject"
                                            }
                                        </button>

                                    </div>

                                </div>

                            </div>

                        )

                    }

                </>
            )
            :
            (

                <div
                    className={`rounded-xl py-4 text-center font-semibold ${note.status === "APPROVED"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                >
                    {note.status === "APPROVED"
                        ? " This note has already been approved."
                        : " This note has already been rejected."}
                </div>

            )

    );

};

export default AdminButton;