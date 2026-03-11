import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Img,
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
  highlight,
  image_header,
  main,
  paragraph,
} from "./style";
import type * as React from "react";

interface EmailTemplateProps {
  absenceCost: number;
  presenteismCost: number;
  turnoverCost: number;
}

export const EmailROI: React.FC<EmailTemplateProps> = ({
  absenceCost,
  presenteismCost,
  turnoverCost,
}) => (
  <Html>
    <Head />
    <Preview>Riepilogo dei costi critici per la tua azienda</Preview>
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
          <Heading style={heading}>Riepilogo Costi Aziendali</Heading>
          <Text style={paragraph}>Ciao,</Text>
          <Text style={paragraph}>
            grazie per aver completato il modulo sul nostro sito 🚀
          </Text>

          <Section style={highlight}>
            <Text
              style={{ ...paragraph, marginBottom: "20px", fontSize: "16px" }}
            >
              Ecco il riepilogo dei costi critici per la tua azienda:
            </Text>
            <Text style={{ ...paragraph, fontSize: "16px" }}>
              <strong>Costi di assenze per malattia:</strong>{" "}
              <span style={{ color: "#e63946" }}>
                €{absenceCost.toLocaleString("it-IT")}
              </span>
            </Text>
            <Text style={{ ...paragraph, fontSize: "16px" }}>
              <strong>Costo presenteismo:</strong>{" "}
              <span style={{ color: "#e63946" }}>
                €{presenteismCost.toLocaleString("it-IT")}
              </span>
            </Text>
            <Text style={{ ...paragraph, fontSize: "16px", marginBottom: 0 }}>
              <strong>Costo turnover:</strong>{" "}
              <span style={{ color: "#e63946" }}>
                €{turnoverCost.toLocaleString("it-IT")}
              </span>
            </Text>
          </Section>

          <Text style={{ ...paragraph, fontSize: "16px", fontWeight: "500" }}>
            Perché questi dati sono importanti per la tua azienda:
          </Text>

          <Text style={{ ...paragraph, paddingLeft: "20px" }}>
            📊 I costi di assenze per malattia influenzano direttamente la
            produttività e il bilancio aziendale.
          </Text>
          <Text style={{ ...paragraph, paddingLeft: "20px" }}>
            💼 Il costo del presenteismo riflette la perdita di produttività
            quando i dipendenti lavorano in condizioni non ottimali.
          </Text>
          <Text style={{ ...paragraph, paddingLeft: "20px" }}>
            🔄 Il costo del turnover indica quanto la tua azienda spende per
            sostituire e formare nuovi dipendenti.
          </Text>

          <Text style={{ ...paragraph, marginTop: "24px" }}>
            <strong>Non disperare, Welbemo è al tuo fianco!</strong> Vieni a
            trovarci su{" "}
            <a href="https://www.welbemo.com" style={{ color: "#57CC99" }}>
              welbemo.com
            </a>{" "}
            o contattaci a{" "}
            <a href="mailto:team@welbemo.com" style={{ color: "#57CC99" }}>
              team@welbemo.com
            </a>
          </Text>
        </Section>
        <Section style={footer}>
          <Text style={footerText}>
            Cordiali saluti,
            <br />
            Il Team di Welbemo
          </Text>
        </Section>
      </Container>
    </Body>
  </Html>
);

export default EmailROI;
