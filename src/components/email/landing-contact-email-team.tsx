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

interface ContactEmailProps {
  email: string;
  companyName: string;
  message: string;
}

export const ContactEmailTeam = ({
  email,
  companyName,
  message,
}: ContactEmailProps) => (
  <Html>
    <Head />
    <Preview>Nuovo contatto dal form</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={header}>
          <Heading style={heading}>Nuovo contatto dal form</Heading>
        </Section>
        <Section style={content}>
          <Text style={paragraph}>Email: {email}</Text>
          <Text style={paragraph}>Azienda: {companyName}</Text>
          <Text style={paragraph}>Messaggio: {message}</Text>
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

export default ContactEmailTeam;
