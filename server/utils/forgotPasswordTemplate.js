const forgotPasswordTemplate = ({ name, otp }) => {
    return `
    <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #f0f0f0; border-radius: 24px; overflow: hidden; shadow: 0 4px 12px rgba(0,0,0,0.05);">
      
      <div style="background-color: #ffffff; padding: 32px 20px 20px 20px; text-align: center; border-bottom: 1px solid #f8f9fa;">
        <h1 style="color: #16a34a; margin: 0; font-size: 28px; font-weight: 800; letter-spacing: -0.5px;">Grozo</h1>
      </div>

      <div style="padding: 40px 40px; background-color: #ffffff; line-height: 1.5;">
        <h2 style="color: #111827; margin-top: 0; font-size: 22px; font-weight: 700; text-align: center;">Verify your email</h2>
        
        <p style="color: #4b5563; font-size: 16px; text-align: center; margin-bottom: 30px;">
          Hi ${name}, use the verification code below to reset your Grozo account password.
        </p>

        <div style="text-align: center; margin: 40px 0;">
          <div style="background-color: #f0fdf4; color: #16a34a; padding: 24px 40px; font-size: 36px; font-weight: 800; letter-spacing: 12px; border-radius: 16px; display: inline-block; border: 1px solid #dcfce7;">
            ${otp}
          </div>
          <p style="color: #9ca3af; font-size: 13px; margin-top: 15px;">
            This code expires in <strong>10 minutes</strong>.
          </p>
        </div>

        <div style="background-color: #f9fafb; border-radius: 12px; padding: 20px; margin-top: 30px;">
            <p style="color: #6b7280; font-size: 14px; margin: 0; text-align: center;">
              <strong>Security Note:</strong> If you did not request this change, please ignore this email or contact support if you have concerns.
            </p>
        </div>
      </div>

      <div style="background-color: #ffffff; padding: 30px 20px; text-align: center; border-top: 1px solid #f3f4f6;">
        <p style="color: #9ca3af; font-size: 12px; margin: 0; text-align: center;">
          Sent with ❤️ from the Grozo Team
        </p>
        <p style="color: #d1d5db; font-size: 11px; margin-top: 8px; text-align: center;">
          &copy; ${new Date().getFullYear()} Grozo Inc. All rights reserved.
        </p>
      </div>
    </div>
    `;
};

export default forgotPasswordTemplate;