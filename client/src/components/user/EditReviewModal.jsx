import { useEffect, useState } from "react";
import { Rating } from "react-simple-star-rating";
import { api } from "../../api/axios";
import toast from "react-hot-toast";

const EditReviewModal = ({ open, review, onClose, reviews, setReviews, userReview, setUserReview, averageRating, setAverageRating, totalReviews }) => {

    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {

        if (review) {
            setRating(review.rating);
            setComment(review.comment);
        }

    }, [review]);

    if (!open) return null;

    const handleUpdate = async () => {

        if (rating === 0) {
            toast.error("Please select a rating");
            return;
        }

        if (!comment.trim()) {
            toast.error("Please write a review");
            return;
        }

        setLoading(true);

        try {

            const response = await api.patch(`/review/${review.id}`,
                {
                    rating,
                    comment,
                }
            );

            const updatedReview = response.data.review;

            const oldRating = review.rating;

            // Update review list
            setReviews(prev =>
                prev.map(r =>
                    r.id === updatedReview.id
                        ? {
                            ...updatedReview,
                            user: review.user,
                        }
                        : r
                )
            );

            // Update user's review
            setUserReview({
                ...updatedReview,
                user: review.user,
            });

            // Update average rating
            const newAverage =
                (
                    (averageRating * totalReviews)
                    - oldRating
                    + updatedReview.rating
                ) / totalReviews;

            setAverageRating(newAverage);

            toast.success("Review updated successfully");

            onClose();

        }
        catch (err) {

            console.log(err.response);

            toast.error(
                err.response?.data?.message ||
                "Unable to update review"
            );

        }
        finally {

            setLoading(false);

        }

    };

    

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

            <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl">

                <h2 className="text-2xl font-bold">
                    Edit Review
                </h2>

                <p className="mt-2 text-gray-500">
                    Update your rating and review.
                </p>

                <div className="mt-6">

                    <Rating
                        initialValue={rating}
                        onClick={setRating}
                        fillColor="#fbbf24"
                        emptyColor="#d1d5db"
                        size={26}
                        SVGstyle={{ display: "inline-block" }}
                    />

                </div>

                <textarea
                    rows={5}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="mt-6 w-full rounded-xl border border-gray-300 p-4 outline-none resize-none focus:border-black"
                />

                <div className="mt-6 flex justify-end gap-3">

                    <button
                        onClick={onClose}
                        disabled={loading}
                        className="rounded-xl border px-6 py-3 hover:bg-gray-100"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleUpdate}
                        disabled={loading}
                        className="rounded-xl bg-black px-6 py-3 text-white hover:bg-gray-800 disabled:opacity-60"
                    >
                        {loading ? "Updating..." : "Update Review"}
                    </button>

                </div>

            </div>

        </div>

    );

};

export default EditReviewModal;