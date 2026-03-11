import User from "@/app/models/User";
import bcryptjs from "bcryptjs";
import { Resend } from "resend";
import { NextResponse } from "next/server";
import RecoverEmail from "@/components/email/recover-email";
import VerifyEmail from "@/components/email/verify-email";
import ContactEmail from "@/components/email/landing-contact-email-user";
import ContactEmailTeam from "@/components/email/landing-contact-email-team";
import NotificationEmail from "@/components/email/notification-email";
import { getTranslationEmail } from "./mail_translation";
import EmailROI from "@/components/email/roi-results";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmailRecoverPassword = async ({ email, userId }: any) => {
  const hashedToken = await bcryptjs.hash(userId.toString(), 10);
  let user;

  user = await User.findByIdAndUpdate(userId, {
    forgotPasswordToken: hashedToken,
    forgotPasswordTokenExpiry: Date.now() + 3600000,
  });

  const lang = user.language;

  const { data, error } = await resend.emails.send({
    from: "Welbemo <support@welbemo.com>",
    to: [email],
    subject: getTranslationEmail("reset-password", lang),
    react: RecoverEmail({ name: user.firstName, hashedToken, lang }),
  });

  if (error) {
    console.log(error);
    return new NextResponse("Error sending email", { status: 500 });
  }

  return data;
};

// La email di conferma non avrà la lingua aggiornata, lo sistemiamo in futuro, NON TOCCARE
export const sendEmailVerify = async ({ email, userId }: any) => {
  const hashedToken = await bcryptjs.hash(userId.toString(), 10);
  let user;

  user = await User.findByIdAndUpdate(userId, {
    verifyToken: hashedToken,
    verifyTokenExpiry: Date.now() + 3600000,
  });

  const lang = user.language;

  const { data, error } = await resend.emails.send({
    from: "Welbemo <support@welbemo.com>",
    to: [email],
    subject: getTranslationEmail("confirm-email", lang),
    react: VerifyEmail({ hashedToken, lang }),
  });

  if (error) {
    console.log(error);
    return new NextResponse("Error sending email", { status: 500 });
  }

  return data;
};

export const sendEmailContact = async ({
  email,
  companyName,
  message,
}: any) => {
  const { data, error } = await resend.emails.send({
    from: "Welbemo <support@welbemo.com>",
    to: [email],
    subject: "Grazie per averci contattato",
    react: ContactEmail({ email, companyName }),
  });

  if (error) {
    console.log(error);
    return new NextResponse("Error sending email", { status: 500 });
  }

  const { data: teamData, error: teamError } = await resend.emails.send({
    from: "Welbemo <contact@welbemo.com>",
    to: ["team@welbemo.com"],
    subject: "Richiesta di contatto",
    react: ContactEmailTeam({ email, companyName, message }),
  });

  if (teamError) {
    console.log(teamError);
    return new NextResponse("Error sending email", { status: 500 });
  }

  return teamData;
};

export const sendEmailROI = async (email: string, results: any) => {
  const { data, error } = await resend.emails.send({
    from: "Welbemo <support@welbemo.com>",
    to: [email],
    subject: "Ecco i tuoi risultati da Welbemo",
    react: EmailROI({
      absenceCost: results.absenceCost,
      presenteismCost: results.presenteismCost,
      turnoverCost: results.turnoverCost,
    }),
  });

  if (error) {
    console.log(error);
    return new NextResponse("Error sending email", { status: 500 });
  }

  return data;
};

export const sendEmailNotification = async ({
  email,
  lang,
  message,
}: {
  email: string;
  lang: Language;
  message: { language: string; title: string; message: string };
}) => {
  const { data, error } = await resend.emails.send({
    from: "Welbemo <support@welbemo.com>",
    to: [email],
    subject: getTranslationEmail("new_notification", lang),
    // subject: "Hai una nuova notifica da Welbemo!",
    react: NotificationEmail({
      title: message.title,
      message: message.message,
      email,
      lang,
    }),
  });

  if (error) {
    console.log(error);
    return new NextResponse("Error sending email", { status: 500 });
  }

  return new NextResponse("Email sent", { status: 200 });
};
