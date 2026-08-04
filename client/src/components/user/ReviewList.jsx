import ReviewCard from "./ReviewCard";

const ReviewList = ({ reviews, userReview, setShowEditModal, setSelectedReview, handleDeleteReview }) => {

    if (reviews.length === 0) {
        return (
            <div className="mt-8 text-gray-500">
                No reviews yet.
            </div>
        );
    }

    return (

        <div className="mt-8 space-y-5">

            {
                reviews.slice(0, 4).map((review) => (
                    <ReviewCard
                        key={review.id}
                        review={review}
                        isOwner={userReview?.id === review.id}
                        setShowEditModal={setShowEditModal}
                        setSelectedReview={setSelectedReview}
                        handleDeleteReview={handleDeleteReview}
                    />
                ))
            }

        </div>

    );

};

export default ReviewList;