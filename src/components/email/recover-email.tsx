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

interface RecoverEmailProps {
  name: string;
  hashedToken: string;
  lang: "it" | "en";
}

const baseUrl = process.env.NEXTAUTH_URL ? `${process.env.NEXTAUTH_URL}` : "";

export const RecoverEmail = ({
  name,
  hashedToken,
  lang,
}: RecoverEmailProps) => (
  <Html>
    <Head />
    <Preview>{getTranslationEmail("reset-password", lang)}</Preview>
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
            {getTranslationEmail("hello", lang)} {name},
          </Text>
          <Text style={paragraph}>
            <span style={{ fontWeight: "bold" }}>
              {getTranslationEmail("request-change-password", lang)}
            </span>
          </Text>
          <Button
            href={`${baseUrl}/client/changePassword?token=${hashedToken}`}
            style={button}
          >
            {getTranslationEmail("change-password", lang)}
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

export default RecoverEmail;
