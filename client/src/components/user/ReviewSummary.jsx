import { Rating } from "react-simple-star-rating";
import { useNavigate } from "react-router-dom";

const ReviewSummary = ({ averageRating, totalReviews, noteId }) => {

    const navigate = useNavigate();

    if (totalReviews === 0) {

        return (

            <section className="mt-16">

                <h2 className="text-2xl font-bold">
                    Reviews
                </h2>

                {/* <p className="mt-4 text-gray-500">
                    No reviews yet.
                </p> */}

            </section>

        );

    }

    return (

        <section className="mt-16">

            <h2 className="text-2xl font-bold">
                Reviews
            </h2>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">

                <Rating
                    initialValue={averageRating}
                    readonly={true}
                    SVGstyle={{ display: "inline-block" }}
                    fillColor="#fbbf24"
                    emptyColor="#d1d5db"
                    size={20}
                />

                <div className="flex items-center gap-2">

                    <span className="text-2xl sm:text-3xl font-bold">
                        {averageRating.toFixed(1)}
                    </span>

                    <span className="text-sm sm:text-base text-gray-500">
                        ({totalReviews} {totalReviews === 1 ? "Review" : "Reviews"})
                    </span>

                </div>

            </div>

            {totalReviews > 4 && (
                <button
                    onClick={() => navigate(`/notes/${noteId}/reviews`)}
                    className="mt-6 rounded-xl border border-gray-300 px-6 py-3 text-sm font-medium transition hover:bg-gray-100"
                >
                    View All Reviews
                </button>
            )}

        </section>

    );

};

export default ReviewSummary;