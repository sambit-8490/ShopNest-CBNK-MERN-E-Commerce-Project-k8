const nodemailer = require("nodemailer");

const isTestMode = process.env.TEST_MODE === "true";

const sendEmail = async ({ email, subject, message }) => {
  try {
    // ---- TEST MODE: skip real Gmail sending ----
    if (isTestMode) {
      console.log("========== [TEST_MODE] EMAIL (not actually sent) ==========");
      console.log("To:", email);
      console.log("Subject:", subject);
      console.log("Body:", message);
      console.log("=============================================================");
      return;
    }

    // ---- REAL MODE ----
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS, // App Password mapping
      },
    });
    const mailOptions = {
      from: `"CBNK Support" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: subject,
      html: message,
    };
    await transporter.sendMail(mailOptions);
    console.log(`Email successfully sent to ${email}`);
  } catch (error) {
    console.error(`Failed to send email to ${email}: ${error.message}`);
  }
};

module.exports = sendEmail;
