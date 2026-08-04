import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../api/axios";
import toast from "react-hot-toast";
import ReviewCard from "../../components/user/ReviewCard";

const AllReviews = () => {

    const { noteId } = useParams();
    const navigate = useNavigate();

    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchReviews = async () => {

            setLoading(true);

            try {

                const response = await api.get(`/review/${noteId}`);

                setReviews(response.data.reviews);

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

        fetchReviews();

    }, [noteId]);

    if (loading) {

        return (
            <div className="flex min-h-screen items-center justify-center">
                <p className="text-lg text-gray-500">
                    Loading reviews...
                </p>
            </div>
        );

    }

    return (

        <div className="min-h-screen bg-white px-6 py-12 md:px-20 lg:px-36">

            {/* Back Button */}

            <button
                onClick={() => navigate(-1)}
                className="mb-8 text-gray-600 transition hover:text-black"
            >
                ← Back
            </button>

            {/* Heading */}

            <h1 className="mb-8 text-3xl font-bold md:text-4xl">
                All Reviews
            </h1>

            {/* Reviews */}

            {reviews.length === 0 ? (

                <p className="text-gray-500">
                    No reviews yet.
                </p>

            ) : (

                <div className="space-y-5">

                    {reviews.map((review) => (

                        <ReviewCard
                            key={review.id}
                            review={review}
                            isOwner={false}
                        />

                    ))}

                </div>

            )}

        </div>

    );

};

export default AllReviews;