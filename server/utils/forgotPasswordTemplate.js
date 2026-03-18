const forgotPasswordTemplate = ({ name, otp }) => {
    return `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 12px; overflow: hidden;">
      <div style="background-color: #000000; padding: 20px; text-align: center;">
        <h1 style="color: #ffffff; margin: 0; font-size: 24px; letter-spacing: 1px;">Grozo</h1>
      </div>

      <div style="padding: 40px 30px; background-color: #ffffff; line-height: 1.6;">
        <h2 style="color: #333333; margin-top: 0;">Reset your password</h2>
        <p style="color: #555555; font-size: 16px;">
          Hello <strong>${name}</strong>,
        </p>
        <p style="color: #555555; font-size: 16px;">
          You requested a password reset. Please use the following One-Time Password (OTP) to reset your password. This OTP is valid for 10 minutes.
        </p>

        <div style="text-align: center; margin: 35px 0;">
          <div style="background-color: #f4f4f4; color: #ff9800; padding: 20px; font-size: 32px; font-weight: bold; letter-spacing: 8px; border-radius: 8px; display: inline-block; border: 2px dashed #ff9800;">
            ${otp}
          </div>
        </div>

        <p style="color: #777777; font-size: 14px;">
          Alternatively, you can reset your password by clicking the link in your browser if you are already on the reset page.
        </p>
        
        <p style="color: #777777; font-size: 14px;">
          If you didn't request a password reset, please ignore this email.
        </p>
      </div>

      <div style="background-color: #f9f9f9; padding: 20px; text-align: center; border-top: 1px solid #eeeeee;">
        <p style="color: #999999; font-size: 12px; margin: 0;">
          &copy; ${new Date().getFullYear()} Grozo. All rights reserved.
        </p>
      </div>
    </div>
    `;
};

export default forgotPasswordTemplate;
