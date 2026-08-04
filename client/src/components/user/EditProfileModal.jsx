import { useState } from "react";
import { api } from "../../api/axios";
import toast from "react-hot-toast";

const EditProfileModal = ({ profile, setProfile, onClose }) => {
    const [name, setName] = useState(profile.name);
    const [about, setAbout] = useState(profile.about || "");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name.trim()) {
            toast.error("Name cannot be empty");
            return;
        }

        try {
            setLoading(true);

            const response = await api.patch("/auth/profile", {
                name,
                about,
            });

            setProfile((prev) => ({
                ...prev,
                ...response.data.user,
            }));

            toast.success(response.data.message);

            onClose();
        } catch (err) {
            console.error(err.response);
            toast.error(
                err.response?.data?.message || "Unable to update profile"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

            <div className="w-full max-w-xl rounded-2xl bg-white shadow-2xl">

                {/* Header */}

                <div className="border-b px-6 py-5">

                    <h2 className="text-2xl font-bold">
                        Edit Profile
                    </h2>

                    <p className="mt-1 text-gray-500">
                        Update your personal information.
                    </p>

                </div>

                <form onSubmit={handleSubmit} className="p-6">

                    {/* Name */}

                    <div>

                        <label className="block text-sm font-medium mb-2">
                            Name
                        </label>

                        <input
                            type="text"
                            value={name}
                            maxLength={50}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-black"
                        />

                    </div>

                    {/* About */}

                    <div className="mt-6">

                        <label className="block text-sm font-medium mb-2">
                            About
                        </label>

                        <textarea
                            rows={5}
                            value={about}
                            maxLength={300}
                            onChange={(e) => setAbout(e.target.value)}
                            placeholder="Tell everyone something about yourself..."
                            className="w-full resize-none rounded-xl border px-4 py-3 outline-none focus:border-black"
                        />

                        <p className="mt-2 text-right text-sm text-gray-400">
                            {about.length}/300
                        </p>

                    </div>

                    {/* Buttons */}

                    <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl border px-6 py-3 font-medium hover:bg-gray-100 transition"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="rounded-xl bg-black px-6 py-3 font-medium text-white hover:bg-gray-800 transition disabled:opacity-60"
                        >
                            {loading ? "Saving..." : "Save Changes"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
};

export default EditProfileModal;