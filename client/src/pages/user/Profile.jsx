import { useContext, useEffect, useState } from "react";
import { api } from "../../api/axios";
import toast from "react-hot-toast";

import { AppContext } from "../../context/AppContext";

import ProfileHeader from "../../components/user/ProfileHeader";
import StatisticsSection from "../../components/user/StatisticsSection";
import BankSection from "../../components/user/BankSection";
import EditProfileModal from "../../components/user/EditProfileModal";
import EditBankModal from "../../components/user/EditBankModal";

const Profile = () => {

    const { user } = useContext(AppContext);

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showEditProfile, setShowEditProfile] = useState(false);
    const [showEditBankDetails,setShowEditBankDetails]=useState(false);

    useEffect(() => {

        const fetchProfile = async () => {

            try {

                const response = await api.get("/auth/profile");

                setProfile(response.data.profile);

            }
            catch (err) {

                console.log(err.response);

                toast.error(
                    err.response?.data?.message ||
                    "Unable to load profile."
                );

            }
            finally {

                setLoading(false);

            }

        };

        if (user) {
            fetchProfile();
        }

    }, [user]);

    if (loading) {
        return (
            <div className="min-h-screen flex justify-center items-center text-3xl text-gray-500">
                Loading...
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="min-h-screen flex justify-center items-center text-2xl text-gray-500">
                Unable to load profile.
            </div>
        );
    }

    return (

        <div className="min-h-screen bg-gray-50">

            <div className="max-w-7xl mx-auto p-8 space-y-8">

                <ProfileHeader profile={profile} onEdit={() => setShowEditProfile(true)} />

                <StatisticsSection stats={profile.stats} />

                <BankSection bankDetails={profile.bankdetails} onEdit={()=>setShowEditBankDetails(true)}/>

                {
                    showEditProfile && (
                        <EditProfileModal
                            profile={profile}
                            setProfile={setProfile}
                            onClose={() => setShowEditProfile(false)}
                        />
                    )
                }

                {
                    showEditBankDetails && (
                        <EditBankModal
                            bankDetails={profile.bankdetails}
                            setProfile={setProfile}
                            onClose={() => setShowEditBankDetails(false)}
                        />
                    )
                }

            </div>

        </div>

    );
};

export default Profile;