import razorpay from 'razorpay'
import { prisma } from '../lib/prisma.js';
import { TError } from '../ErrorClass/TError.js';
import crypto from 'crypto'

//for making paymnets via razorpay
const razorpayInstance = new razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
})

//API to make payments via razorpay
export const createOrder = async (req, res) => {
    const userId = req.user.id;

    const noteId = req.params.noteId;

    const note = await prisma.note.findUnique({
        where: {
            id: noteId,
        }
    })

    if (!note) throw new TError(404, "Note not found");
    if (note.authorId === userId) throw new TError(400, "You cannot purchase your own note");

    const existingPurchase = await prisma.purchase.findFirst({
        where: {
            noteId,
            userId,
        }
    })
    if (existingPurchase) throw new TError(400, "Already purchased");

    const price = note.price;

    if (Number(price) === 0) {
        const purchase = await prisma.purchase.create({
            data: {
                noteId,
                userId,
                pricePaid: price,
            }
        })

        return res.status(201).json({ success: true, purchase });
    }

    const options = {
        amount: Number(price) * 100,//razorpay excepts paise therefore we are converting it to this
        currency: process.env.CURRENCY,
        receipt: `receipt_${note.id.slice(0, 8)}_${Date.now()}`
    };

    const order = await razorpayInstance.orders.create(options);

    res.status(200).json({ success: true, order });
}

export const verifyPayment = async (req, res) => {
    const userId = req.user.id;
    const { noteId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const generatedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)//Creates an HMAC generator using SHA-256 and your secret key
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)//Feeds the message (order_id|payment_id) into it.
        .digest("hex");//Produces the final hexadecimal signature.

    if (generatedSignature != razorpay_signature) throw new TError(400, "Invalid payment signature");

    const { price } = await prisma.note.findFirst({
        where: {
            id: noteId,
        },
        select: {
            price: true,
        }
    })

    const purchase = await prisma.purchase.create({
        data: {
            noteId,
            userId,
            pricePaid: price,
        }
    })

    res.status(201).json({ success: true, purchase });

}