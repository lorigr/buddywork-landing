import * as React from "react";
import {
  Html,
  Button,
  Head,
  Body,
  Container,
  Heading,
  Preview,
  Section,
  Text,
  Img,
} from "@react-email/components";
import {
  button,
  container,
  content,
  footer,
  footerText,
  header,
  heading,
  image_header,
  main,
  paragraph,
} from "./style";
import { getTranslationEmail } from "@/utils/mail_translation";

interface NotificationEmailProps {
  title: string;
  message: string;
  email: string;
  lang: Language;
}

export const NotificationEmail = ({
  title,
  message,
  email,
  lang,
}: NotificationEmailProps) => (
  <Html>
    <Head />
    <Preview>{getTranslationEmail("new_notification", lang)}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={header}>
          <Img
            src="https://wbdev.wearewelbemo.cloud/wb_logos/full_primary.png"
            width="200"
            height="50"
            style={image_header}
            alt="Welbemo Logo"
          />
        </Section>
        <Section style={content}>
          <Text style={paragraph}>
            {getTranslationEmail("hello", lang)}, {email}
          </Text>
          <Text style={paragraph}>
            <span style={{ fontWeight: "bold" }}>
              {getTranslationEmail("you_ve_got_new_notification", lang)}:
            </span>
          </Text>
          <Text style={paragraph}>{title}</Text>
          <Text style={paragraph}>{message}</Text>
          <Button href="https://www.welbemo.com/client" style={button}>
            {getTranslationEmail("go_to_welbemo", lang)}
          </Button>
          <Text style={paragraph}>{getTranslationEmail("thanks", lang)},</Text>
        </Section>
        <Section style={footer}>
          <Text style={footerText}>
            {getTranslationEmail("copyright", lang)}
          </Text>
        </Section>
      </Container>
    </Body>
  </Html>
);

export default NotificationEmail;
