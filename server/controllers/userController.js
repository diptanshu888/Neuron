import { TError } from "../ErrorClass/TError.js";
import validator from 'validator';
import bcrypt from 'bcrypt';
import { prisma } from '../lib/prisma.js'
import { sendToken } from "../utils/sendToken.js";


//for user registration
export const registeruser = async (req, res) => {
    console.log(req.body);
    const { name, email, password } = req.body;





    const ruser = await prisma.user.findUnique({
        where: {
            email: email
        }
    })
    if (ruser) throw new TError(409, "User already exists");

    //hashing user password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const userData = {
        email,
        password: hashedPassword,
        name,

    };

    const user = await prisma.user.create({//this returns an object containing the id only
        data: userData,
        select: { //here we are fetching only the id,name and email bcoz that is what required for creating token which adds to security and query optimization
            id: true,
            name: true,
            email: true,
        },
    })



    return sendToken(res, user);

}



//for user login
export const loginUser = async (req, res) => {

    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
        where: {
            email: email,
        }
    })
    if (!user) throw new TError(401, "Invalid email or password");
    const isMatch = await bcrypt.compare(password, user.password);


    if (isMatch) {


        const nuser = {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
        }

        return sendToken(res, nuser);

    }
    else throw new TError(401, "Invalid email or password");

}

//for logout

export const userLogout = (req, res) => {
    return res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
    }).status(200).json({ message: "User logged out successfully" })
}

//to get the current user and whether he has a bank account or not
export const getCurrentUser = async (req, res) => {
    const userId = req.user.id;
    const user = await prisma.user.findUnique({
        where: {
            id: userId,
        },
        select: {
            name: true,
            email: true,
            id: true,
            role: true,
        }
    })

    const bankDetails = await prisma.bankDetails.findUnique({
        where: {
            userId,
        }
    })
    if (bankDetails) user.bankStatus = true;
    else user.bankStatus = false;

    res.status(200).json({ success: true, user });
}

//to let the user submit his bank details
export const bankDetails = async (req, res) => {
    const userId = req.user.id;

    const {
        accountHolderName,
        bankName,
        accountNumber,
        ifscCode,
        upiId,
    } = req.body;

    if (!accountHolderName || !bankName || !accountNumber || !ifscCode)
        throw new TError(400, "All required fields must be provided");

    const existing = await prisma.bankDetails.findUnique({
        where: {
            userId,
        },
    });

    if (existing)
        throw new TError(400, "Bank details already exist");

    const details = await prisma.bankDetails.create({
        data: {
            userId,
            accountHolderName,
            bankName,
            accountNumber,
            ifscCode,
            upiId,
        },
    });

    res.status(201).json({
        success: true,
        details,
    });
}


//get the profile of the current user
export const profile = async (req, res) => {

    const id = req.user.id;

    const [
        user,
        uploadCount,
        approvedCount,
        rejectedCount,
        pendingCount,
        earnings,
        pendingPayout,
    ] = await Promise.all([

        prisma.user.findUnique({
            where: {
                id,
            },
            select: {
                id: true,
                name: true,
                email: true,
                about: true,
                bankdetails: {
                    select: {
                        accountHolderName: true,
                        accountNumber: true,
                        bankName: true,
                        ifscCode: true,
                        upiId: true,
                    },
                },
            },
        }),

        prisma.note.count({
            where: {
                authorId: id,
            },
        }),

        prisma.note.count({
            where: {
                authorId: id,
                status: "APPROVED",
            },
        }),

        prisma.note.count({
            where: {
                authorId: id,
                status: "REJECTED",
            },
        }),

        prisma.note.count({
            where: {
                authorId: id,
                status: "PENDING",
            },
        }),

        prisma.purchase.aggregate({
            where: {
                note: {
                    authorId: id,
                },
            },
            _sum: {
                pricePaid: true,
            },
        }),

        prisma.purchase.aggregate({
            where: {
                paidToAuthor: false,
                note: {
                    authorId: id,
                },
            },
            _sum: {
                pricePaid: true,
            },
        }),

    ]);

    if (!user) throw new TError(404, "User not found");


    res.status(200).json({
        success: true,
        profile: {
            ...user,
            stats: {
                uploadCount,
                approvedCount,
                rejectedCount,
                pendingCount,
                totalEarnings: earnings._sum.pricePaid ?? 0,
                pendingPayout: pendingPayout._sum.pricePaid ?? 0,
            },
        },
    });

};

//edit the profile
export const editProfile = async (req, res) => {

    const userId = req.user.id;

    const { name, about } = req.body;

    const updatedUser = await prisma.user.update({
        where: {
            id: userId,
        },
        data: {
            ...(name && { name }),
            ...(about && { about }),
        },
        select: {
            id: true,
            name: true,
            email: true,
            about: true,
        },
    });

    res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        user: updatedUser,
    });

};


//edit the bank details
export const editBankDetails = async (req, res) => {
    const userId = req.user.id;

    const {
        accountHolderName,
        bankName,
        accountNumber,
        ifscCode,
        upiId,
    } = req.body;

    if (!accountHolderName || !bankName || !accountNumber || !ifscCode) {
        throw new TError(400, "Compulsory fields cannot be left empty");
    }

    const updatedBankDetails = await prisma.bankDetails.update({
        where: {
            userId,
        },
        data: {
            accountHolderName,
            bankName,
            accountNumber,
            ifscCode,
            upiId,
        },
        select: {
            accountHolderName: true,
            bankName: true,
            accountNumber: true,
            ifscCode: true,
            upiId: true,
        },
    });

    res.status(200).json({
        success: true,
        message: "Bank details updated successfully",
        bankDetails: updatedBankDetails,
    });
};