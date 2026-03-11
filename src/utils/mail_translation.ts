const email_translation = [
  {
    key: "hello",
    text: {
      it: "Ciao ",
      en: "Hello ",
    },
  },
  {
    key: "thanks",
    text: {
      it: "Grazie, il Team di Welbemo",
      en: "Thanks, the Welbemo Team",
    },
  },
  {
    key: "copyright",
    text: {
      it: "© 2025 Welbemo. Tutti i diritti riservati.",
      en: "© 2025 Welbemo. All rights reserved.",
    },
  },
  {
    key: "reset-password",
    text: {
      it: "Reimposta la tua password",
      en: "Reset your password",
    },
  },
  {
    key: "request-change-password",
    text: {
      it: "Hai richiesto di cambiare la password del tuo account. Per favore, clicca sul pulsante qui sotto per procedere:",
      en: "You requested to change your account password. Please click the button below to proceed:",
    },
  },
  {
    key: "change-password",
    text: {
      it: "Cambia Password",
      en: "Change Password",
    },
  },
  {
    key: "not-request",
    text: {
      it: "Se non hai richiesto questa modifica, puoi ignorare questa email in sicurezza.",
      en: "If you did not request this change, you can safely ignore this email.",
    },
  },
  {
    key: "new_notification",
    text: {
      it: "Hai una nuova notifica da Welbemo!",
      en: "You have a new notification from Welbemo!",
    },
  },
  {
    key: "you_ve_got_new_notification",
    text: {
      it: "Hai ricevuto una nuova notifica",
      en: "You have received a new notification",
    },
  },
  {
    key: "go_to_welbemo",
    text: {
      it: "Vai su Welbemo",
      en: "Go to Welbemo",
    },
  },
  {
    key: "notification_title",
    text: {
      it: "Notifica da Welbemo",
      en: "Notification from Welbemo",
    },
  },
  {
    key: "notification_message",
    text: {
      it: "Come stai oggi? Vieni a fare un questionario per scoprirlo 🤗",
      en: "How are you today? Come and take a questionnaire to find out 🤗",
    },
  },
  {
    key: "confirm-email",
    text: {
      it: "Conferma la tua email",
      en: "Confirm your email",
    },
  },
  {
    key: "confirm-email-body",
    text: {
      it: "Grazie per esserti registrato sul nostro sito. Per completare la registrazione e attivare il tuo account, per favore clicca sul pulsante qui sotto:",
      en: "Thank you for registering on our website. To complete the registration and activate your account, please click the button below:",
    },
  },
];

export function getTranslationEmail(key: string, lang: Language) {
  const translation = email_translation.find((t) => t.key === key);
  if (!translation) return "";
  return translation.text[lang];
}
