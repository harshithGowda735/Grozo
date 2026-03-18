const verifyEmailTemplate = ({ name, url }) => {
  return `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 12px; overflow: hidden;">
      <div style="background-color: #000000; padding: 20px; text-align: center;">
        <h1 style="color: #ffffff; margin: 0; font-size: 24px; letter-spacing: 1px;">Binkeyit</h1>
      </div>

      <div style="padding: 40px 30px; background-color: #ffffff; line-height: 1.6;">
        <h2 style="color: #333333; margin-top: 0;">Confirm your email address</h2>
        <p style="color: #555555; font-size: 16px;">
          Hello <strong>${name}</strong>,
        </p>
        <p style="color: #555555; font-size: 16px;">
          Thank you for joining <b>grozo</b>! To complete your registration and secure your account, please verify your email address by clicking the button below.
        </p>

        <div style="text-align: center; margin: 35px 0;">
          <a href="${url}" style="background-color: #ff9800; color: #ffffff; padding: 14px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; display: inline-block; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            Verify Email Address
          </a>
        </div>

        <p style="color: #777777; font-size: 14px;">
          If the button above doesn't work, copy and paste this link into your browser: <br>
          <a href="${url}" style="color: #ff9800; word-break: break-all;">${url}</a>
        </p>
      </div>

      <div style="background-color: #f9f9f9; padding: 20px; text-align: center; border-top: 1px solid #eeeeee;">
        <p style="color: #999999; font-size: 12px; margin: 0;">
          &copy; ${new Date().getFullYear()} grozo. All rights reserved.
        </p>
      </div>
    </div>
  `;
};

export default verifyEmailTemplate;