import { useState, useEffect, useRef } from "react";
import { Rating } from "react-simple-star-rating";
import { MoreVertical } from "lucide-react";

const ReviewCard = ({ review, isOwner, setShowEditModal, setSelectedReview,handleDeleteReview }) => {

    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {

        const handleClickOutside = (event) => {

            if (
                menuRef.current &&
                !menuRef.current.contains(event.target)
            ) {
                setShowMenu(false);
            }

        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };

    }, []);

    const formattedDate = new Date(review.createdAt).toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric",
        }
    );

    return (

        <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 md:p-6 shadow-sm">

            {/* Header */}

            <div className="flex justify-between items-start">

                <div className="min-w-0 flex-1">

                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 wrap-break-word">
                        {review.user.name}
                    </h3>

                    <p className="mt-1 text-xs sm:text-sm text-gray-500">
                        {formattedDate}
                    </p>

                    <div className="mt-2">
                        <Rating
                            initialValue={review.rating}
                            readonly
                            size={20}
                            SVGstyle={{ display: "inline-block" }}
                            fillColor="#fbbf24"
                            emptyColor="#d1d5db"
                        />
                    </div>

                </div>

                {isOwner && (

                    <div ref={menuRef} className="relative">

                        <button
                            onClick={() => setShowMenu(prev => !prev)}
                            className="rounded-full p-2 hover:bg-gray-100 transition"
                        >
                            <MoreVertical size={18} />
                        </button>

                        {showMenu && (

                            <div className="absolute right-0 top-10 z-20 w-36 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">

                                <button
                                    onClick={() => {
                                        setSelectedReview(review);
                                        setShowEditModal(true);
                                        setShowMenu(false);
                                    }}
                                    className="w-full px-4 py-3 text-left text-sm hover:bg-gray-100 transition"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => {
                                        handleDeleteReview(review.id);
                                        setShowMenu(false);
                                    }}
                                    className="w-full px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50 transition"
                                >
                                    Delete
                                </button>

                            </div>

                        )}

                    </div>

                )}

            </div>

            {/* Comment */}

            <p className="mt-4 text-sm sm:text-base leading-6 text-gray-700 wrap-break-word">
                {review.comment}
            </p>

        </div>

    );

};

export default ReviewCard;