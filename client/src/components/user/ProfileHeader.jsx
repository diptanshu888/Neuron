import { UserPen } from "lucide-react";

const ProfileHeader = ({ profile,onEdit }) => {

    return (
        <section className="bg-white rounded-2xl shadow-sm border p-8">

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 ">

                <div>

                    <h1 className="text-3xl font-bold text-gray-900 wrap-break-word">
                        {profile.name}
                    </h1>

                    <p className="mt-2 text-gray-500 wrap-break-word">
                        {profile.email}
                    </p>

                    <p className="mt-5 max-w-2xl leading-7 text-gray-600 wrap-break-word">
                        {profile.about}
                    </p>

                </div>

                <button
                    onClick={onEdit}
                    className="flex items-center gap-2 self-start rounded-xl bg-black text-white px-5 py-3 font-medium hover:bg-gray-800 transition-all duration-200 shadow-sm"
                >
                    <UserPen size={18} />
                    Edit Profile
                </button>

            </div>

        </section>
    );
};

export default ProfileHeader;