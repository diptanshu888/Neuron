import { useNavigate } from "react-router-dom";

const PendingReviewTable = ({ notes }) => {

    const navigate = useNavigate();
    if (notes.length === 0) {

        return (

            <div className="bg-white rounded-xl border p-10 text-center text-gray-500">

                No pending reviews.

            </div>

        );

    }

    return (

        <div className="bg-white rounded-xl border shadow-sm overflow-hidden">

            <table className="min-w-full">

                <thead className="bg-gray-50">

                    <tr>

                        <th className="text-left p-4">Title</th>

                        <th className="text-left p-4">Author</th>

                        <th className="text-left p-4">Price</th>

                        <th className="text-left p-4">Pages</th>

                        <th className="text-left p-4">Uploaded</th>

                        <th className="text-center p-4">Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        notes.map((note) => (

                            <tr
                                key={note.id}
                                className="border-t hover:bg-gray-50 transition"
                            >

                                <td className="p-4 font-medium">
                                    {note.title}
                                </td>

                                <td className="p-4">
                                    {note.author.name}
                                </td>

                                <td className="p-4">
                                    ₹{Number(note.price).toFixed(2)}
                                </td>

                                <td className="p-4">
                                    {note.pageCount}
                                </td>

                                <td className="p-4">
                                    {new Date(note.createdAt).toLocaleDateString()}
                                </td>

                                <td className="p-4 text-center">

                                    <button

                                        onClick={() =>
                                            navigate(`/note/${note.id}`)
                                        }

                                        className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"

                                    >

                                        Review

                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

};

export default PendingReviewTable;