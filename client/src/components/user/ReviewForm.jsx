import { useState } from "react";
import { Rating } from "react-simple-star-rating";
import { api } from "../../api/axios";
import toast from "react-hot-toast";

const ReviewForm = ({ noteId, reviews, averageRating, totalReviews, setReviews, setAverageRating, setTotalReviews, setUserReview }) => {

    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (loading) return;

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

            const response = await api.post(`/review/${noteId}`, {
                rating,
                comment,
            });

            const review = response.data.review;

            setReviews((prev) => [review, ...prev]);

            const newAverage =
                ((averageRating * totalReviews) + review.rating) /
                (totalReviews + 1);

            setAverageRating(newAverage);
            setTotalReviews(totalReviews + 1);
            setUserReview(review);

            setRating(0);
            setComment("");

            toast.success("Review submitted successfully.");

        }
        catch (err) {

            console.log(err.response?.data);

            toast.error(
                err.response?.data?.message ||
                "Cannot submit review"
            );

        }
        finally {

            setLoading(false);

        }

    };

    return (

        <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 lg:p-8 shadow-sm">

            <h2 className="text-xl sm:text-2xl font-bold">
                Write a Review
            </h2>

            <p className="mt-2 text-sm sm:text-base text-gray-500">
                Tell other students what you think about these notes.
            </p>

            {/* Rating */}

            <div className="mt-6">

                <label className="block mb-3 text-sm sm:text-base font-medium">
                    Rating
                </label>

                <Rating
                    onClick={(value) => setRating(value)}
                    initialValue={rating}
                    size={26}
                    fillColor="#fbbf24"
                    emptyColor="#d1d5db"
                    SVGstyle={{ display: "inline-block" }}
                />

            </div>

            {/* Review */}

            <div className="mt-6">

                <label className="block mb-3 text-sm sm:text-base font-medium">
                    Review
                </label>

                <textarea
                    rows={5}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your experience..."
                    className="w-full rounded-xl border border-gray-300 p-3 sm:p-4 text-sm sm:text-base outline-none focus:border-black resize-none"
                />

            </div>

            {/* Button */}

            <button
                onClick={handleSubmit}
                disabled={loading}
                className="mt-6 w-full sm:w-auto rounded-xl bg-black px-6 sm:px-8 py-3 text-sm sm:text-base font-medium text-white transition hover:bg-gray-800 disabled:opacity-60"
            >
                {loading ? "Submitting..." : "Submit Review"}
            </button>

        </div>

    );

};

export default ReviewForm;