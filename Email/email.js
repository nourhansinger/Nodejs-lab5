import nodemailer from "nodemailer"
import {template} from "./emailTemplate.js";
import  jwt from "jsonwebtoken";


export default async function sendEmail(email){
const transporter = nodemailer.createTransport({
  service: "gmail",
  secure: false, 
  auth: {
    user: "nourhansingerr7@gmail.com",
    pass: "jgyl aexz zmev lojz",
  },
});

const emailVer = jwt.sign(email, "myEmail")

  const info = await transporter.sendMail({
    from: "Node js lab 5",
    to: email,
    subject: "Verify your email address please",
    text: "Verify your email address please to access our application.",
    html: template(emailVer), 
  });
  console.log(info.messageId);
}