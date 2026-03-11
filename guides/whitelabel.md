# WHITELABELProc

Processo per la creazione di un'applicazione PWA di Welbemo personalizzata per il cliente.
Per fare ciò è necessaario andare ad ottenere:

- Un dominio dal cliente (cambiare poi NEXTAUTH_URL e NEXT_PUBLIC_SHARE_URL)
- Logo, da andare poi a creare un'icona per l'applicazione

## ENV Variables

- NEXTAUTH_URL: URL del dominio del cliente
- NEXT_PUBLIC_SHARE_URL: URL del dominio del cliente

- WHITELABEL: true
- WHITELABEL_PATH: Nome del cliente (utilizzato per le cartelle delle icone, se il nome contiene spazi vanno sostituiti con \*)
- NEXT_PUBLIC_WHITELABEL_NAME: Nome del cliente (utilizzato per il titolo dell'applicazione)
- NEXT_PUBLIC_WHITELABEL_ICON_PATH: Path dell'icona dell'applicazione
- NEXT_PUBLIC_OG_IMAGE: Path dell'immagine per i social
- NEXT_PUBLIC_WHITELABEL_SLOGAN: Slogan del cliente
- NEXT_PUBLIC_HAS_SUPPORT: true/false (se il cliente ha il supporto in chat che viene offerto direttamente da Welbemo)
- NEXT_PUBLIC_SUPPORT_EMAIL: Email per il supporto che DEVE essere fornita dal cliente

### Esempio

```bash
NEXTAUTH_URL=https://essentia.wearewelbemo.cloud
NEXT_PUBLIC_SHARE_URL=https://essentia.wearewelbemo.cloud
WHITELABEL=true
NEXT_PUBLIC_WHITELABEL_NAME=Essentia Salutis
WHITELABEL_PATH=essentia
NEXT_PUBLIC_WHITELABEL_ICON_PATH=/whitelabels/essentia/apple-touch-icon.png
NEXT_PUBLIC_OG_IMAGE=http://essentiasalutis.it/wp-content/uploads/2022/03/logo_es_footer_prova99a.png
NEXT_PUBLIC_WHITELABEL_SLOGAN=Il benessere è un diritto di tutti
NEXT_PUBLIC_HAS_SUPPORT=false
NEXT_PUBLIC_SUPPORT_EMAIL=support@welbemo.com
```

### ATTENZIONE, AGGIUNGERE IL DOMINIO DEL CLIENTE NEL PROGETTO GOOGLE CLOUD PER IL LOGIN TRAMITE GOOGLE
