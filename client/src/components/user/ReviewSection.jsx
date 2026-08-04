import { useEffect, useState } from "react";
import { api } from "../../api/axios";
import toast from "react-hot-toast";
import axios from "axios";
import ReviewSummary from "./ReviewSummary";
import ReviewList from "./ReviewList";
import ReviewForm from "./ReviewForm";
import EditReviewModal from "./EditReviewModal";



const ReviewSection = ({ noteId, isPurchased }) => {

    const [reviews, setReviews] = useState([]);
    const [averageRating, setAverageRating] = useState(0);
    const [totalReviews, setTotalReviews] = useState(0);
    const [loading, setLoading] = useState(true);
    const [userReview, setUserReview] = useState(null);

    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedReview, setSelectedReview] = useState(null);

    useEffect(() => {

        const fetchReview = async () => {

            setLoading(true);

            try {

                const response = await api.get(`/review/${noteId}`);

                console.log(response.data);

                const reviews = response.data.reviews;
                const userReview = response.data.userReview;

                if (userReview) {

                    setReviews([
                        userReview,
                        ...reviews.filter(
                            review => review.id !== userReview.id
                        ),
                    ]);

                } else {

                    setReviews(reviews);

                }

                setAverageRating(response.data.averageRating);
                setTotalReviews(response.data.totalReviews);
                setUserReview(userReview);

            }
            catch (err) {

                console.error(err.response);

                toast.error(
                    err.response?.data?.message ||
                    "Unable to fetch reviews."
                );

            }
            finally {

                setLoading(false);

            }

        };

        fetchReview();

    }, [noteId]);

    const handleDeleteReview = async (reviewId) => {
        try {
            await api.delete(`/review/${reviewId}`);

            const deletedReview = reviews.find(r => r.id === reviewId);

            const updatedReviews = reviews.filter(r => r.id !== reviewId);

            setReviews(updatedReviews);

            setUserReview(null);

            const newTotal = totalReviews - 1;

            setTotalReviews(newTotal);

            if (newTotal === 0) {
                setAverageRating(0);
            } else {
                const newAverage =
                    ((averageRating * totalReviews) - deletedReview.rating) /
                    newTotal;

                setAverageRating(newAverage);
            }

            setShowEditModal(false);
            setSelectedReview(null);

            toast.success("Review deleted successfully");

        } catch (err) {
            toast.error(
                err.response?.data?.message ||
                "Unable to delete review"
            );
            console.error(err.response?.data);
        }
    };

    return (

        <section className="mt-16">

            <ReviewSummary
                averageRating={averageRating}
                totalReviews={totalReviews}
                noteId={noteId}
            />

            {isPurchased && !userReview && (
                <ReviewForm noteId={noteId}
                    reviews={reviews}
                    averageRating={averageRating}
                    totalReviews={totalReviews}
                    setReviews={setReviews}
                    setAverageRating={setAverageRating}
                    setTotalReviews={setTotalReviews}
                    setUserReview={setUserReview} />
            )}

            <ReviewList
                reviews={reviews}
                userReview={userReview}
                setShowEditModal={setShowEditModal}
                setSelectedReview={setSelectedReview}
                handleDeleteReview={handleDeleteReview}
            />

            <EditReviewModal
                open={showEditModal}
                review={selectedReview}
                onClose={() => setShowEditModal(false)}

                reviews={reviews}
                setReviews={setReviews}

                userReview={userReview}
                setUserReview={setUserReview}

                averageRating={averageRating}
                setAverageRating={setAverageRating}

                totalReviews={totalReviews}
            />

        </section>

    );
};

export default ReviewSection;