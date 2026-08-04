import { useEffect, useState } from "react";
import { api } from "../../api/axios";
import PendingReviewTable from "../../components/admin/PendingReviewTable";
import toast from "react-hot-toast";

const PendingReviews = () => {

    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchNotes = async () => {

            try {

                const response = await api.get("/admin/pending-notes");
                
                setNotes(response.data.pendingNotes);

            }
            catch (err) {

                toast.error(err.response);
                console.error(err);

            }
            finally {

                setLoading(false);

            }

        };

        fetchNotes();

    }, []);

    if (loading) {

        return (
            <h1 className="text-3xl text-center mt-20">
                Loading...
            </h1>
        );

    }

    return (

        <div>

            <div className="mb-8">

                <h1 className="text-4xl font-bold">
                    Pending Reviews
                </h1>

                <p className="text-gray-500 mt-2">
                    Review newly uploaded notes.
                </p>

            </div>

            <PendingReviewTable notes={notes}/>

        </div>

    );

};

export default PendingReviews;