const nodemailer = require("nodemailer")

exports.sendEmail = async ({ email, subject, message }) => {

    try {

        const transport = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL,
                pass: process.env.EMAIL_PASS
            }
        })

        const mailOptions = {
            from: `"💖 Opacarophile" <${process.env.EMAIL}>`,
            to: email,
            subject,
            html: message
        }

        const info = await transport.sendMail(mailOptions)

        return {
            success: true,
            message: "Email sent successfully 💌",
            messageId: info.messageId
        }

    } catch (error) {

        console.error("Email send error ❌", error)

        throw new Error("Unable to send email")
    }
}