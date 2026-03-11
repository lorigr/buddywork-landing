import { toast } from "sonner";

export const sendEmailTest = async () => {
  const response = await fetch("/api/mail/recover", {
    method: "POST",
  });
  if (response.status === 200) {
    toast.success("Email sent");
  } else {
    toast.error("Error sending email");
  }
};
