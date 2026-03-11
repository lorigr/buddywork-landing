const main = {
  backgroundColor: "#f8f7ff",
  fontFamily: "Arial,sans-serif",
  padding: "40px 0",
};

const container = {
  margin: "0 auto",
  padding: "0",
  backgroundColor: "#f8f7ff",
  borderRadius: "8px",
  maxWidth: "600px",
  boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
};

const header = {
  backgroundColor: "#1C1C1C",
  padding: "80px 0",
  textAlign: "center" as const,
};

const heading = {
  color: "#f8f7ff",
  fontSize: "24px",
  margin: "0",
  padding: "30px",
};

const content = {
  margin: "40px 0",
  padding: "0 20px",
};

const paragraph = {
  color: "#1c1c1c",
  fontSize: "16px",
  lineHeight: "1.6",
  margin: "0 0 20px",
  padding: "0 15px",
};

const button = {
  backgroundColor: "#57CC99",
  borderRadius: "5px",
  color: "#f8f7ff",
  display: "block",
  fontSize: "16px",
  margin: "20px auto",
  padding: "10px 0",
  textAlign: "center" as const,
  textDecoration: "none",
  width: "200px",
};

const centeredImageContainer = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  margin: "0 auto",
};

const footer = {
  textAlign: "center" as const,
  backgroundColor: "#1c1c1c",
  padding: "10px 0",
};

const footerText = {
  color: "#f8f7ff",
  fontSize: "12px",
};

const image_header = {
  display: "block",
  margin: "0 auto",
  padding: "10px 0",
  height: "auto",
  maxWidth: "80%",
  width: "200px",
  marginLeft: "10px",
};

export const highlight = {
  backgroundColor: "#57CC99",
  borderRadius: "5px",
  color: "#f8f7ff",
  padding: "10px",
  margin: "20px 0",
  fontSize: "16px",
  lineHeight: "1.6",
  textAlign: "center" as const,
  fontWeight: "bold",
  textTransform: "uppercase" as const,
  boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
  border: "1px solid #1c1c1c",
  width: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  marginLeft: "auto",
  marginRight: "auto",
};

export {
  main,
  container,
  header,
  heading,
  content,
  paragraph,
  button,
  centeredImageContainer,
  footer,
  footerText,
  image_header,
};
