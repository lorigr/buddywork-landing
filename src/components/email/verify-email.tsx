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
} from "@react-email/components";
import {
  button,
  container,
  content,
  footer,
  footerText,
  header,
  heading,
  main,
  paragraph,
} from "./style";
import { getTranslationEmail } from "@/utils/mail_translation";

interface VerifyEmailProps {
  hashedToken: string;
  lang: Language;
}

const baseUrl = process.env.NEXTAUTH_URL ? `${process.env.NEXTAUTH_URL}` : "";

export const VerifyEmail = ({ hashedToken, lang }: VerifyEmailProps) => (
  <Html>
    <Head />
    <Preview>{getTranslationEmail("confirm-email", lang)}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={header}>
          <Heading style={heading}>
            {getTranslationEmail("confirm-email", lang)}
          </Heading>
        </Section>
        <Section style={content}>
          <Text style={paragraph}>{getTranslationEmail("hello", lang)},</Text>
          <Text style={paragraph}>
            {getTranslationEmail("confirm-email-body", lang)}
          </Text>
          <Button
            href={`${baseUrl}/client/verifyemail?token=${hashedToken}`}
            style={button}
          >
            {getTranslationEmail("confirm-email", lang)}
          </Button>
          <Text style={paragraph}>
            {getTranslationEmail("not-request", lang)}
          </Text>
          <Text style={paragraph}>{getTranslationEmail("thanks", lang)}</Text>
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

export default VerifyEmail;
