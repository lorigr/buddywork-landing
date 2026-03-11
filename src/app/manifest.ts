import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  const whitelabel = process.env.WHITELABEL === "true";
  let app_name = "Welbemo";
  let icon_192 = "icons/icon192.png";
  let icon_512 = "icons/icon512.png";
  if (whitelabel) {
    app_name = process.env.NEXT_PUBLIC_WHITELABEL_NAME || "Welbemo";
    const whitelabel_path = process.env.WHITELABEL_PATH;
    icon_192 = `whitelabels/${whitelabel_path}/icon192.png`;
    icon_512 = `whitelabels/${whitelabel_path}/icon512.png`;
  }
  return {
    name: app_name,
    short_name: app_name,
    description:
      "Migliora il benessere sul posto di lavoro attraverso metodologie scientificamente validate",
    start_url: "../client/login",
    display: "standalone",
    orientation: "portrait",
    background_color: "#55b8b4",
    theme_color: "#55b8b4",
    icons: [
      {
        src: icon_192,
        sizes: "any",
        type: "image/x-icon",
        purpose: "maskable",
      },
      {
        src: icon_192,
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: icon_512,
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
