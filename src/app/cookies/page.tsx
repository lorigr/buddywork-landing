import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function CookiePolicy() {
  return (
    <div className="container mx-auto space-y-8 px-4 py-8 text-base-content">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-4xl font-bold">Cookie Policy</h1>

        <Card className="mb-8">
          <CardContent className="pt-6">
            <p className="mb-4 text-base-content/80">
              Visitando il sito, web e mobile,
              https&#58;&#47;&#47;www&#46;welbemo&#46;com&#47; di
              propriet&agrave; di Welbemo SRL &#40;in seguito
              &quot;Titolare&quot;&#41; il browser &#40;mostrando
              automaticamente il banner con l&apos;informativa &quot;breve&quot;
              relativa ai cookies&#41; richiede all&apos;utente di prestare il
              proprio consenso o diniego all&apos;utilizzo dei cookies,
              cos&igrave; come descritto in questa Cookie Policy e
              nell&apos;Informativa Privacy visualizzabile al seguente link
              https&#58;&#47;&#47;www&#46;welbemo&#46;com&#47;privacy&#46;
            </p>
            <p className="text-base-content/80">
              La presente informativa, resa dal Titolare, descrivere le
              tipologie di cookie utilizzati e le finalit&agrave; dei cookie
              installati sul sito
              https&#58;&#47;&#47;www&#46;welbemo&#46;com&#47; nonch&eacute; di
              descrivere e definire quelli di eventuali terze parti
              coinvolte&#46;
            </p>
          </CardContent>
        </Card>

        <div className="space-y-12">
          <section>
            <h2 className="mb-4 text-2xl font-semibold">Definizione</h2>
            <Card>
              <CardContent className="pt-6 text-base-content">
                <div className="prose prose-slate max-w-none">
                  <h3 className="mb-3 text-xl font-medium text-base-content">
                    Che cosa sono i cookie?
                  </h3>
                  <p className="mb-4">
                    I cookie sono stringhe di testo di piccole dimensioni che i
                    siti visitati dall&apos;utente inviano al terminale
                    dell&apos;utente &#40;solitamente browser&#41;, dove vengono
                    memorizzati per poi essere ritrasmessi agli stessi siti alla
                    successiva visita del medesimo utente&#46;
                  </p>
                  <p className="mb-4">
                    I cookie vengono distinti in base al soggetto che li
                    installa sul terminale dell&apos;utente:
                  </p>
                  <ol className="mb-4 list-decimal space-y-2 pl-6 text-base-content">
                    <li className="text-base-content">
                      Cookie proprietari &#40;cd. &quot;di prima
                      parte&quot;&#41;, installati dallo stesso gestore del sito
                      che l&apos;utente sta visitando, al fine di consentire
                      all&apos;utente di navigare in modo pi&ugrave; efficiente
                      e&#47;o di monitorare le azioni esercitate dallo
                      stesso&#59;
                    </li>
                    <li>
                      Cookie di terze parti, nel corso della navigazione sul
                      sito, l&apos;utente pu&ograve; ricevere sul suo terminale
                      anche cookie che vengono inviati da siti o da web server,
                      diversi da quello che si sta attualmente visitando, per le
                      medesime finalit&agrave; sopra citate&#46;
                    </li>
                  </ol>
                  <p className="mb-4">
                    I cookie sono usati per differenti finalit&agrave; e si
                    differenziano gli uni dagli altri proprio sulla base delle
                    finalit&agrave; perseguite da chi li utilizza&#46; Si
                    distinguono in:
                  </p>
                  <ul className="mb-4 list-disc space-y-2 pl-6">
                    <li className="text-base-content">
                      <strong className="text-primary">
                        &quot;cookie tecnici&quot;
                      </strong>{" "}
                      utilizzati al solo fine di effettuare la trasmissione di
                      una comunicazione su una rete di comunicazione elettronica
                      o nella misura strettamente necessaria al fornitore di un
                      servizio esplicitamente richiesto dall&apos;utente&#58;
                      permettono al sito che li ha installati di ricordare, ad
                      esempio, le preferenze espresse dall&apos;utente durante
                      la navigazione o di effettuare un acquisto o di
                      autenticarsi&#46; Per l&apos;installazione di tali cookie
                      non &egrave; richiesto il preventivo consenso degli
                      utenti, mentre resta fermo l&apos;obbligo di fornire
                      l&apos;informativa&#59;
                    </li>
                    <li className="text-base-content">
                      <strong className="text-primary">
                        &quot;cookie statistici&quot;
                      </strong>{" "}
                      utilizzati per monitorare le performances del sito, per
                      esempio per conoscere il numero di pagine visitate o il
                      numero di utenti che hanno visualizzato una determinata
                      sezione&#46; L&apos;analisi di questi cookie genera dati
                      statistici anonimi e aggregati senza riferimento alcuno
                      all&apos;identit&agrave; dei navigatori del sito&#46; Sono
                      utili anche per valutare eventuali modifiche e
                      miglioramenti da apportare al sito stesso&#46;
                    </li>
                    <li className="text-base-content">
                      <strong className="text-primary">
                        &quot;cookie di profilazione&quot;
                      </strong>{" "}
                      volti a creare profili relativi all&apos;utente consentono
                      al sito che li ha installati di monitorare la navigazione
                      dell&apos;utente anche allo scopo di inviare
                      pubblicit&agrave; o di offrire servizi in linea con le
                      preferenze manifestate dall&apos;utente durante la
                      navigazione in rete&#46; In ragione della particolare
                      invasivit&agrave; di tali dispositivi la normativa europea
                      e italiana prevede che l&apos;utente debba essere
                      adeguatamente informato sull&apos;uso degli stessi ed
                      esprima il proprio valido consenso all&apos;utilizzo&#46;
                    </li>
                    <li className="text-base-content">
                      <strong className="text-primary">
                        &quot;cookie di Social Network&quot;
                      </strong>{" "}
                      consentono di condividere anche con altri utenti i
                      contenuti del sito che si sta visitando o di manifestare
                      la vostra opinione in merito&#46; Sono i cookie
                      tipicamente utilizzati per attivare le funzioni &quot;Mi
                      piace&quot; o &quot;Segui&quot; dei Social Network quali
                      Facebook e Twitter, solo per citarne alcuni&#46; Queste
                      funzioni consentono ai Social Network di identificare i
                      propri utenti e raccogliere informazioni anche mentre
                      navigano su altri siti&#46; Si raccomanda di consultare la
                      privacy policy di ciascuno dei Social Network utilizzati
                      per conoscere finalit&agrave; e modalit&agrave; del
                      trattamento dei dati personali da essi effettuato&#46;
                    </li>
                  </ul>
                  <p>
                    Se vuoi saperne di pi&ugrave;, puoi consultare il seguente
                    sito&#58;
                    <br />
                    <a
                      href="https://www.garanteprivacy.it/web/guest/home/docweb/-/docweb-display/docweb/3118884"
                      className="text-blue-600 hover:underline"
                    >
                      https&#58;&#47;&#47;www&#46;garanteprivacy&#46;it&#47;web&#47;guest&#47;home&#47;docweb&#47;-&#47;docweb-display&#47;docweb&#47;3118884
                    </a>
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold">
              Cookie Tecnici di Navigazione
            </h2>
            <Card>
              <CardContent className="space-y-6 pt-6">
                <div>
                  <h3 className="mb-3 text-xl font-medium">
                    Cookie &quot;strettamente necessari di navigazione o di
                    sessione&quot;
                  </h3>
                  <p className="mb-4">
                    Questi cookie sono essenziali al fine di consentire di
                    navigare in tutto il sito ed utilizzare a pieno le sue
                    caratteristiche, come ad esempio accedere alle varie aree
                    protette del sito&#46; Senza questi cookie alcuni servizi
                    necessari, come la compilazione di un form per un concorso,
                    l&apos;autenticazione per accesso ad aree riservate o la
                    realizzazione di un acquisto, non possono essere fruiti&#46;
                  </p>
                </div>
                <Separator />
                <div>
                  <h3 className="mb-3 text-xl font-medium">
                    Cookie &quot;di funzionalit&agrave;&quot;
                  </h3>
                  <p className="mb-4">
                    I cookie consentono al sito di ricordare le scelte fatte
                    dall&apos;utente &#40;come il nome, la lingua o la regione
                    di provenienza&#41; permettendo all&apos;utente la
                    navigazione in funzione di una serie di criteri selezionati
                    e forniscono funzionalit&agrave; avanzate
                    personalizzate&#46; Questi cookie possono essere utilizzati
                    anche per ricordare le modifiche apportate alla dimensione
                    del testo, font ed altre parti di pagine web che &egrave;
                    possibile personalizzare&#46; Essi possono anche essere
                    utilizzati per fornire servizi che hai chiesto come guardare
                    un video o i commenti su un blog, memorizzare i consensi
                    prestati dall&apos;utente&#46;
                  </p>
                </div>
                <Separator />
                <div>
                  <h3 className="mb-3 text-xl font-medium">
                    Cookie analitici &quot;finalizzati alle prestazioni&quot;
                  </h3>
                  <p className="mb-4">
                    Questi cookie raccolgono informazioni su come gli utenti
                    utilizzano un sito, ad esempio, quali sono le pagine
                    pi&ugrave; visitate, se si ricevono messaggi di errore da
                    pagine web&#46; Questi cookie non raccolgono informazioni
                    che identificano un visitatore&#46; Tutte le informazioni
                    raccolte tramite cookie sono aggregate e quindi anonime&#46;
                    Vengono utilizzati solo per migliorare il funzionamento di
                    un sito web&#46;
                  </p>
                </div>
                <Separator />
                <div>
                  <h3 className="mb-3 text-xl font-medium">NextAuth.js</h3>
                  <p>
                    NextAuth.js &egrave; una libreria open-source per
                    l&apos;autenticazione in applicazioni web basate su
                    Next.js&#46; Framework progettato per essere semplice da
                    configurare e altamente personalizzabile, consente di
                    gestire facilmente autenticazione e autorizzazione
                    &#40;https&#58;&#47;&#47;next-auth&#46;js&#46;org&#47;&#41;
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold">
              Cookie di Terze Parti
            </h2>
            <Card>
              <CardContent className="space-y-6 pt-6">
                <div>
                  <p className="mb-4">
                    Allo scopo di migliorare e ottimizzare costantemente il
                    servizio, il sito utilizza tecnologie di Google Analytics ad
                    altri sistemi per eseguire analisi del sito&#46;
                  </p>
                </div>
                <Separator />
                <div>
                  <h3 className="mb-3 text-xl font-medium">PostHog Inc.</h3>
                  <p className="mb-4">
                    PostHog con IP anonimizzato &egrave; un servizio di analisi
                    web fornito da PostHog Inc., che &egrave; il relativo
                    titolare del trattamento, che consente di analizzare come
                    l&apos;utente utilizza il sito&#46;
                    <br />
                    Le informazioni generate dal cookie sull&apos;utilizzo dei
                    Siti Web &#40;compreso l&apos;indirizzo IP anonimo&#41;&#46;
                    <br />
                    PostHog Inc. utilizzer&agrave; queste informazioni allo
                    scopo di esaminare l&apos;utilizzo del sito da parte
                    dell&apos;utente, compilare report sulle attivit&agrave; del
                    sito per gli operatori dello stesso e condividerli con gli
                    altri servizi sviluppati da Google&#46; PostHog Inc. non
                    assocer&agrave; l&apos;indirizzo IP a nessun altro dato
                    posseduto da PostHog Inc&#46;
                    <br />
                    In Google Analytics 4, gli indirizzi IP vengono utilizzati
                    al momento della raccolta e poi eliminati prima che i dati
                    vengano registrati in qualsiasi data center o server
                    &#40;https&#58;&#47;&#47;posthog&#46;com&#47;&#41;
                  </p>
                  <p className="mb-4">
                    Dati Personali raccolti&#58; Cookie e Dati di utilizzo&#46;
                    <br />
                    Luogo del trattamento&#58; Europa – Privacy Policy
                  </p>
                </div>
                <Separator />
                <div>
                  <h3 className="mb-3 text-xl font-medium">
                    Widget Video YouTube
                  </h3>
                  <p className="mb-4">
                    Attraverso questo servizio, fornito da Google Inc.
                    &#40;Google&#41;, YouTube permette di includere i video sul
                    sito web del Titolare tramite una procedura di
                    incorporamento guidata, disponibile cliccando su
                    &quot;Condividi&quot; direttamente sotto il video che
                    l&apos;Utente sta guardando&#46;
                  </p>
                  <p>
                    Dati Personali raccolti&#58; Cookie e Dati di utilizzo&#46;
                    <br />
                    Luogo del trattamento&#58; Europa – Privacy Policy
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold">Gestione dei Cookie</h2>
            <Card>
              <CardContent className="pt-6">
                <div className="grid gap-6">
                  <div>
                    <p className="mb-4">
                      &Egrave; possibile rimuovere i cookie esistenti e bloccare
                      l&apos;installazione di nuovi cookie anche mediante le
                      impostazioni del browser&#46;
                    </p>
                    <p className="mb-4">
                      I browser pi&ugrave; diffusi prevedono la
                      possibilit&agrave; di bloccare esclusivamente i cookies di
                      terze parti, accettando solo quelli propri del sito&#46;
                    </p>
                    <p className="mb-4">
                      La procedura per la gestione dei cookie &egrave; diversa
                      per ciascun browser&#46; Si riportano di seguito le
                      istruzioni per i browser pi&ugrave; diffusi&#46;
                    </p>
                  </div>
                  <Separator />
                  <div>
                    <h3 className="mb-3 text-xl font-medium">Google Chrome</h3>
                    <p className="mb-4">
                      Per sapere come gestire i cookie tramite le impostazioni
                      di questo browser&#58;
                      <br />
                      <a
                        href="https://support.google.com/chrome/answer/95647?hl=it"
                        className="text-blue-600 hover:underline"
                      >
                        https&#58;&#47;&#47;support&#46;google&#46;com&#47;chrome&#47;answer&#47;95647&#63;hl&#61;it
                      </a>
                    </p>
                  </div>
                  <Separator />
                  <div>
                    <h3 className="mb-3 text-xl font-medium">Microsoft Edge</h3>
                    <p className="mb-4">
                      Per sapere come gestire i cookie, eliminarli, bloccarli,
                      selezionarli tramite le impostazioni di questo
                      browser&#58;
                      <br />
                      <a
                        href="https://support.microsoft.com/it-it/topic/visualizzare-i-cookie-in-microsoft-edge-a7d95376-f2cd-8e4a-25dc-1de753474879"
                        className="text-blue-600 hover:underline"
                      >
                        https&#58;&#47;&#47;support&#46;microsoft&#46;com&#47;it-it&#47;topic&#47;visualizzare-i-cookie-in-microsoft-edge-a7d95376-f2cd-8e4a-25dc-1de753474879
                      </a>
                    </p>
                  </div>
                  <Separator />
                  <div>
                    <h3 className="mb-3 text-xl font-medium">Firefox</h3>
                    <p className="mb-4">
                      Per sapere come gestire i cookie tramite le impostazioni
                      di questo browser&#58;
                      <br />
                      <a
                        href="https://support.mozilla.org/it/kb/Gestione%20dei%20cookie"
                        className="text-blue-600 hover:underline"
                      >
                        https&#58;&#47;&#47;support&#46;mozilla&#46;org&#47;it&#47;kb&#47;Gestione&#37;20dei&#37;20cookie
                      </a>
                    </p>
                  </div>
                  <Separator />
                  <div>
                    <h3 className="mb-3 text-xl font-medium">Safari</h3>
                    <p className="mb-4">
                      Per sapere come gestire i cookie tramite le impostazioni
                      di questo browser&#58;
                      <br />
                      <a
                        href="https://support.apple.com/it-it/guide/safari/sfri11471/mac"
                        className="text-blue-600 hover:underline"
                      >
                        https&#58;&#47;&#47;support&#46;apple&#46;com&#47;it-it&#47;guide&#47;safari&#47;sfri11471&#47;mac
                      </a>
                    </p>
                    <p className="mb-4">
                      Per sapere come gestire i cookie tramite le impostazioni
                      di questo browser su iPhone o iPad&#58;
                      <br />
                      <a
                        href="https://support.apple.com/it-it/HT201265"
                        className="text-blue-600 hover:underline"
                      >
                        https&#58;&#47;&#47;support&#46;apple&#46;com&#47;it-it&#47;HT201265
                      </a>
                    </p>
                  </div>
                  <Separator />
                  <div>
                    <h3 className="mb-3 text-xl font-medium">Opera</h3>
                    <p>
                      Per sapere come gestire i cookie tramite le impostazioni
                      di questo browser&#58;
                      <br />
                      <a
                        href="https://www.opera.com/help/tutorials/security/privacy/"
                        className="text-blue-600 hover:underline"
                      >
                        https&#58;&#47;&#47;www&#46;opera&#46;com&#47;help&#47;tutorials&#47;security&#47;privacy&#47;
                      </a>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold">
              Modifiche alla Cookie Policy
            </h2>
            <Card>
              <CardContent className="pt-6">
                <p className="mb-4 text-base-content/80">
                  La presente Cookie Policy potr&agrave; essere, in qualsiasi
                  momento, modificata e&#47;o aggiornata, la invitiamo pertanto
                  a consultare periodicamente questa pagina&#46;
                </p>
                <p className="text-base-content/80">
                  Ultimo aggiornamento&#58; 09&#47;03&#47;2025
                </p>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}
