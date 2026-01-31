import { brevoMailer } from "./brevo-mailer";
import { newAdminEmail } from "./utils";

const email = "techthings94@gmail.com";
const first_name = "Tech";
const last_name = "Things";
const company_name = "Dosee Africa";
const role = "Admin";
const password = "TempPass123!";

const main = async () => {
  await brevoMailer.sendEmail({
    to: [{ email: email, name: `${first_name} ${last_name}` }],
    subject: "You have been added as an Admin",
    htmlContent: newAdminEmail({
      fullname: `${first_name} ${last_name}`,
      email: email,
      companyName: company_name,
      role: role,
      loginLink: "https://dashboard.doseeafrica.com/login",
      password, // Optional
    }),
  });
};

main();
