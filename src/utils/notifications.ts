import webPush from "web-push";
import { sendEmailNotification } from "./mailer";
import User from "@/app/models/User";

export const Notification = [
  {
    language: "en",
    title: process.env.NEXT_PUBLIC_WHITELABEL_NAME || "Welbemo",
    message: "How are you today? Come and take a questionnaire to find out 🤗",
  },
  {
    language: "it",
    title: process.env.NEXT_PUBLIC_WHITELABEL_NAME || "Welbemo",
    message: "Come stai oggi? Vieni a fare un questionario per scoprirlo 🤗",
  },
];

async function sendEmail(
  email: string,
  lang: Language,
  notification: any,
): Promise<boolean> {
  try {
    const email_res = await sendEmailNotification({
      email,
      lang,
      message: notification || Notification[0],
    });
    if (email_res?.status === 200) {
      console.log("Send email to ", email);
      return true;
    } else {
      console.log("Failed to send email to ", email);
      return false;
    }
  } catch (err) {
    console.log(`Email notification failed for user ${email}:`, err);
    return false;
  }
}

export async function sendNotification(user: any) {
  if (
    !process.env.NEXT_PUBLIC_WEB_PUSH_PUBLIC_KEY ||
    !process.env.WEB_PUSH_EMAIL ||
    !process.env.WEB_PUSH_PRIVATE_KEY
  ) {
    throw new Error("Environment variables supplied not sufficient.");
  }

  const subscription = user.notification_subscription;
  const email = user.email;
  const lang = user.language;
  const notification = Notification.find((n) => n.language === lang);

  console.log("try to send notify to", subscription, email);

  if (!subscription || !subscription.endpoint) {
    console.log("found no subscription for user, try to go with mail", email);
    return await sendEmail(email, lang, notification);
  } else if (subscription && subscription.endpoint) {
    try {
      webPush.setVapidDetails(
        `mailto:${process.env.WEB_PUSH_EMAIL}`,
        process.env.NEXT_PUBLIC_WEB_PUSH_PUBLIC_KEY,
        process.env.WEB_PUSH_PRIVATE_KEY,
      );

      const push_result = await webPush.sendNotification(
        subscription,
        JSON.stringify({
          title: notification?.title || "Notification from Welbemo",
          message:
            notification?.message ||
            "How are you today? Come and take a questionnaire to find out 🤗",
        }),
      );
      console.log("Push notification sent:", push_result);
      if (push_result.statusCode == 201) {
        console.log("Push notification sent to ", email);
        return true;
      } else {
        return await sendEmail(email, lang, notification);
      }
    } catch (err: any) {
      console.log(`Push notification failed for user ${email}:`, err);
      if (err.statusCode === 404 || err.statusCode === 410) {
        try {
          await User.findByIdAndUpdate(user._id, {
            $unset: { notification_subscription: "" },
          });
          return await sendEmail(email, lang, notification);
        } catch (updateErr) {
          console.log(`Failed to update user ${email}:`, updateErr);
        }
      }
      return false;
    }
  }
}
