/**
 * SHARED CONSTANTS & STYLES
 */
const BRAND_COLOR = "#01B3B2";
const TEXT_COLOR = "#52687e";
const BG_COLOR = "#f4f6f8";
const LOGO_URL =
  "https://ik.imagekit.io/umaja/do_see_africa_logo_JYzPSEXRR.png?ik-sdk-version=javascript-1.4.3&updatedAt=1673379979473";

/**
 * 1. THE MASTER LAYOUT
 * This wraps all specific email content in a consistent, responsive shell.
 */
const MainLayout = (content: string, unsubscribeEmail?: string) => {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Do See Africa</title>
  <style>
    body { margin: 0; padding: 0; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: ${BG_COLOR}; }
    .container { width: 100%; max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
    .content { padding: 40px 30px; color: ${TEXT_COLOR}; line-height: 1.6; font-size: 16px; }
    .header { text-align: center; padding: 30px 0 0 0; }
    .footer { text-align: center; font-size: 12px; color: #999; padding: 20px; background-color: ${BG_COLOR}; }
    .btn { display: inline-block; padding: 12px 24px; background-color: ${BRAND_COLOR}; color: #ffffff !important; text-decoration: none; border-radius: 5px; font-weight: bold; margin-top: 20px; }
    a { color: ${BRAND_COLOR}; text-decoration: none; }
    @media only screen and (max-width: 600px) {
      .content { padding: 20px; }
    }
  </style>
</head>
<body>
  <div style="padding: 40px 0;">
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
      <tr>
        <td align="center">
          
          <div style="margin-bottom: 20px;">
            <img src="${LOGO_URL}" alt="Do See Africa" width="120" style="display: block; border: 0;">
          </div>

          <div class="container">
            <div class="content">
              ${content}
            </div>
          </div>

          <div class="footer">
            <p>&copy; ${new Date().getFullYear()} Umoja Digital Group. All rights reserved.<br>Kigali, Rwanda</p>
            ${
              unsubscribeEmail
                ? `<p><a href="https://doseeafrica.com/unsubscribe/${unsubscribeEmail}">Unsubscribe</a></p>`
                : ""
            }
          </div>

        </td>
      </tr>
    </table>
  </div>
</body>
</html>
  `;
};

/**
 * 2. TEMPLATE GENERATORS
 */

export const resetPasswordEmail = (
  link: string,
  email: string,
  message: string,
): string => {
  const content = `
    <h2 style="color: #333; margin-top: 0;">Password Reset</h2>
    <p>Hi there,</p>
    <p>${message}</p>
    <div style="text-align: center; margin: 30px 0;">
      <a href="${link}" class="btn">Reset My Password</a>
    </div>
    <p style="font-size: 14px;">If the button above doesn't work, copy and paste this link:<br>
    <a href="${link}" style="word-break: break-all;">${link}</a></p>
  `;
  return MainLayout(content, email);
};

export const signUpEmail = (fullname: string, message: string): string => {
  const content = `
    <h2 style="color: #333; margin-top: 0;">Welcome, ${fullname}!</h2>
    <p>${message}</p>
    <div style="margin-top: 20px;">
       <img src="https://ik.imagekit.io/umaja/africa-art_Q3fTSywdE.jpg?ik-sdk-version=javascript-1.4.3" 
            style="width: 100%; border-radius: 8px;" alt="Welcome">
    </div>
    <div style="text-align: center; margin-top: 25px;">
      <a href="https://doseeafrica.com" class="btn">Explore Do See Africa</a>
    </div>
  `;
  return MainLayout(content); // No unsubscribe link for transactional welcome emails usually
};

export const partyEmail = (
  email: string,
  title: string,
  start_date: string,
  start_time: string,
  end_date: string,
  end_time: string,
): string => {
  const content = `
    <h2 style="color: #333; margin-top: 0;">You're Invited!</h2>
    <p>You have been invited to <strong>${title}</strong>.</p>
    
    <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid ${BRAND_COLOR}; margin: 20px 0;">
      <p style="margin: 5px 0;"><strong>Start:</strong> ${start_date} at ${start_time}</p>
      <p style="margin: 5px 0;"><strong>End:</strong> ${end_date} at ${end_time}</p>
    </div>

    <p>If you do not recognize the holder of this private party, kindly ignore this email.</p>
    <div style="text-align: center; margin-top: 30px;">
      <a href="https://doseeafrica.com" class="btn">View Invitation</a>
    </div>
  `;
  return MainLayout(content, email);
};

export const companySetupEmail = ({
  email,
  fullname,
  name,
  code,
}: {
  email: string;
  fullname: string;
  name: string;
  code: string;
}): string => {
  const content = `
    <h2 style="color: #333; margin-top: 0;">Company Created Successfully!</h2>
    <p>Hello <strong>${fullname}</strong>,</p>
    
    <p>Congratulations! Your company <strong>${name}</strong> has been successfully registered on our platform.</p>

    <div style="text-align: center; background-color: #e0f7fa; padding: 20px; border-radius: 8px; margin: 25px 0;">
      <span style="display: block; font-size: 12px; color: #666; text-transform: uppercase; letter-spacing: 1px;">Company Code</span>
      <span style="display: block; font-size: 28px; font-weight: bold; color: ${BRAND_COLOR}; letter-spacing: 2px;">${code}</span>
    </div>

    <h3 style="font-size: 18px; color: #333;">Next Steps:</h3>
    <ul style="padding-left: 20px;">
      <li style="margin-bottom: 10px;">Complete your profile by adding content managers.</li>
      <li style="margin-bottom: 10px;">Add your tour packages, events, products, or parties.</li>
    </ul>

    <div style="text-align: center; margin: 30px 0;">
      <a href="https://dashboard.doseeafrica.com" class="btn">Go to Dashboard</a>
    </div>
  `;
  return MainLayout(content, email);
};

export const newsletterEmail = (email: string, message: string): string => {
  const content = `
    <h2 style="color: #333; margin-top: 0;">Latest Updates</h2>
    <p>${message}</p>
    <div style="margin-top: 20px; border-top: 1px solid #eee; padding-top: 20px;">
      <p style="font-size: 14px; font-style: italic; color: #888;">
        Sent with love from Do See Africa. Together, let's explore the vibrant wonders of Africa.
      </p>
    </div>
   `;
  return MainLayout(content, email);
};

export const newAdminEmail = ({
  fullname,
  email,
  companyName,
  loginLink,
  role = "Administrator",
  password,
}: {
  fullname: string;
  email: string;
  companyName: string;
  loginLink: string;
  role?: string; // Optional: e.g. "Content Manager"
  password?: string; // Optional: Only if you auto-generate a temp password
}): string => {
  const content = `
    <h2 style="color: #333; margin-top: 0;">Admin Access Granted</h2>
    <p>Hello <strong>${fullname}</strong>,</p>
    
    <p>You have been added as an administrator for <strong>${companyName}</strong> on the Do See Africa platform.</p>

    <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; border-left: 4px solid ${BRAND_COLOR}; margin: 25px 0;">
      <p style="margin: 5px 0; font-size: 14px; color: #555;"><strong>Role:</strong> ${role}</p>
      <p style="margin: 5px 0; font-size: 14px; color: #555;"><strong>Username:</strong> ${email}</p>
      ${
        password
          ? `<p style="margin: 5px 0; font-size: 14px; color: #555;"><strong>Temporary Password:</strong> ${password}</p>`
          : ""
      }
    </div>

    <p>Please log in to the dashboard to accept the invitation and set up your account security preferences.</p>

    <div style="text-align: center; margin: 30px 0;">
      <a href="${loginLink}" class="btn">Login to Dashboard</a>
    </div>
    
    <p style="font-size: 13px; color: #999; margin-top: 30px; border-top: 1px solid #eee; padding-top: 10px;">
      Security Tip: If a temporary password was provided, please change it immediately after logging in.
    </p>
  `;
  return MainLayout(content, email);
};

export const platformNewCompanyAlert = ({
  companyName,
  ownerName,
  ownerEmail,
  dashboardLink,
}: {
  companyName: string;
  ownerName: string;
  ownerEmail: string;
  dashboardLink: string;
}): string => {
  const content = `
    <h2 style="color: #333; margin-top: 0;">🚀 New Company Registered</h2>
    <p>Hello Admin,</p>
    <p>A new company has just completed the registration process on the Do See Africa platform.</p>

    <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; border-left: 4px solid ${BRAND_COLOR}; margin: 25px 0;">
      <p style="margin: 5px 0; font-size: 14px; color: #555;"><strong>Company:</strong> ${companyName}</p>
      <p style="margin: 5px 0; font-size: 14px; color: #555;"><strong>Owner:</strong> ${ownerName}</p>
      <p style="margin: 5px 0; font-size: 14px; color: #555;"><strong>Email:</strong> <a href="mailto:${ownerEmail}" style="color: ${BRAND_COLOR};">${ownerEmail}</a></p>
      <p style="margin: 5px 0; font-size: 14px; color: #555;"><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
    </div>

    <p>Please review their details to ensure compliance with platform policies.</p>

    <div style="text-align: center; margin: 30px 0;">
      <a href="${dashboardLink}" class="btn">View Company in Admin Panel</a>
    </div>
  `;
  return MainLayout(content); // No unsubscribe link needed for internal admin alerts
};

export const adminAddedAlert = ({
  recipientName,
  newAdminName,
  newAdminEmail,
  companyName,
  role = "Administrator",
  dashboardLink,
}: {
  recipientName: string;
  newAdminName: string;
  newAdminEmail: string;
  companyName: string;
  role?: string;
  dashboardLink: string;
}): string => {
  const content = `
    <h2 style="color: #333; margin-top: 0;">👥 New Admin Added</h2>
    <p>Hello <strong>${recipientName}</strong>,</p>
    
    <p>This is a notification that a new administrator has been added to <strong>${companyName}</strong>.</p>

    <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; border-left: 4px solid ${BRAND_COLOR}; margin: 25px 0;">
      <p style="margin: 5px 0; font-size: 14px; color: #555;"><strong>Name:</strong> ${newAdminName}</p>
      <p style="margin: 5px 0; font-size: 14px; color: #555;"><strong>Email:</strong> <a href="mailto:${newAdminEmail}" style="color: ${BRAND_COLOR};">${newAdminEmail}</a></p>
      <p style="margin: 5px 0; font-size: 14px; color: #555;"><strong>Role Assigned:</strong> ${role}</p>
      <p style="margin: 5px 0; font-size: 14px; color: #555;"><strong>Date Added:</strong> ${new Date().toLocaleDateString()}</p>
    </div>

    <p>If you did not authorize this action, please access the dashboard immediately to review permissions.</p>

    <div style="text-align: center; margin: 30px 0;">
      <a href="${dashboardLink}" class="btn">Manage Team</a>
    </div>
  `;
  return MainLayout(content);
};
