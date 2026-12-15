import { transporter } from "../config/nodemailer.js";

export async function sendEmail({ to, subject, html }) {
    const info = await transporter.sendMail({
        from: `"Neuron" <${process.env.EMAIL_USER}>`,
        to,
        subject,
        html
    });

    console.log("Email sent:", info.messageId);

    return info;
}
