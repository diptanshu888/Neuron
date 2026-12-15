
import nodemailer from "nodemailer";
import "dotenv/config";

export const transporter = nodemailer.createTransport({// here transporter is an object which is responsible for connecting to the Gmail's SMTP server and sending mail
    service: "gmail",//tells Nodemailer to use Gmail's SMTP configuration.
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});
