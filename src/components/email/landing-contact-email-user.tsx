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
  Link,
  Row,
  Column,
  Img,
} from "@react-email/components";
import {
  container,
  content,
  footer,
  footerText,
  header,
  main,
  paragraph,
  image_header,
} from "./style";

interface ContactEmailProps {
  companyName: string;
  email: string;
}

export const ContactEmail = ({ email, companyName }: ContactEmailProps) => (
  <Html>
    <Head />
    <Preview>Grazie per averci contattato!</Preview>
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
            Ciao, <span style={{ fontWeight: "bold" }}>{email}</span>
          </Text>
          <Text style={paragraph}>
            Grazie per aver contattato il nostro servizio per conto di{" "}
            {companyName}.
          </Text>
          <Text style={paragraph}>
            Abbiamo ricevuto la tua richiesta e ti risponderemo il prima
            possibile.
          </Text>
          <Text style={paragraph}>
            Ci potrai sempre trovare su{" "}
            <span style={{ fontWeight: "bold" }}>LinkedIn</span> e sul{" "}
            <span style={{ fontWeight: "bold" }}>nostro sito</span>
          </Text>
          <Section style={content}>
            <Text style={paragraph}>
              <Link href="https://www.linkedin.com/company/welbemo-com/">
                👉 Clicca qui per seguirci su LinkedIn 👈
              </Link>
            </Text>
          </Section>
          <Text style={paragraph}>
            Se hai bisogno di ulteriori informazioni, non esitare a contattarci.
          </Text>
          <Text style={paragraph}>
            Grazie,
            <br />
            Il Team di Welbemo
          </Text>
        </Section>
        <Section style={footer}>
          <Text style={footerText}>
            © 2025 Welbemo. Tutti i diritti riservati.
          </Text>
        </Section>
      </Container>
    </Body>
  </Html>
);

export default ContactEmail;
