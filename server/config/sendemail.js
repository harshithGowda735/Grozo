import { Resend } from "resend";
import dotenv from "dotenv";

dotenv.config();

// Check if API key exists
if (!process.env.RESEND_API) {
throw new Error("❌ RESEND_API is missing in the .env file");
}

// Initialize Resend
const resend = new Resend(process.env.RESEND_API);

const sendEmail = async ({ sendTo, subject, html }) => {
try {
// Basic validation
if (!sendTo || !subject || !html) {
throw new Error("sendTo, subject, and html are required to send email");
}
console.log("📧 Sending email to:", sendTo);

const { data, error } = await resend.emails.send({
  from: "Grozo <onboarding@resend.dev>", // use verified domain in production
  to: sendTo,
  subject: subject,
  html: html,
});

if (error) {
  console.error("❌ Email sending failed:", error);
  throw new Error(error.message);
}

console.log("✅ Email sent successfully:", data);

return data;


} catch (error) {
console.error("🚨 sendEmail error:", error.message);
throw error;
}
};

export default sendEmail;
