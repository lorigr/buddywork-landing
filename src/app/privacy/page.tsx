import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function PrivacyPolicy() {
  return (
    <div className="container mx-auto space-y-8 px-4 py-8 text-base-content">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-4xl font-bold">Privacy Policy</h1>

        <Card className="mb-8">
          <CardContent className="pt-6">
            <p className="mb-4 text-base-content/80">
              La presente informativa descrive il trattamento di dati personali
              immessi o raccolti sulla piattaforma https://www.welbemo.com/ (di
              seguito la &quot;Piattaforma&quot;) ed &egrave; resa ai sensi
              dell&apos;art. 13 del Regolamento UE 679/2016 (di seguito
              &quot;GDPR&quot;) e della normativa nazionale in tema di privacy e
              protezione dei dati personali applicabile.
            </p>
            <p className="text-base-content/80">
              La presente Informativa si applica a qualsiasi persona fisica che
              utilizza la Piattaforma. Ai fini del presente documento:
            </p>
            <p className="text-base-content/80">
              - per Utente/i Professionale/i che si registra sulla piattaforma
              si intende la persona giuridica che ha stipulato con Welbemo un
              contratto di prestazione di servizi avente ad oggetto la
              fruizione, a favore del proprio personale, di strumenti per
              migliorare la gestione del benessere mentale nel contesto
              lavorativo.
            </p>
            <p className="text-base-content/80">
              - per Utente/i Semplice/i indica il personale operante presso la
              struttura dell&apos;Utente Professionale.
            </p>
          </CardContent>
        </Card>

        <div className="space-y-12">
          <section>
            <h2 className="mb-4 text-2xl font-semibold">
              Identità e Dati di Contatto del Titolare del Trattamento dei Dati
            </h2>
            <Card>
              <CardContent className="pt-6 text-base-content">
                <div className="prose prose-slate max-w-none">
                  <p className="mb-4">
                    Il titolare del trattamento dei Suoi dati personali &egrave;
                    Welbemo SRL (C.F. e P.IVA 13206630017) con sede legale in
                    Via G. Quarello, 15A, 10135 Torino TO in persona del legale
                    rappresentante pro tempore &quot;Welbemo SRL&quot; , e-mail
                    team@welbemo.com .
                  </p>
                  <p className="mb-4">
                    Nel caso in cui il Titolare si avvalga di responsabili o
                    su-responsabili del trattamento ai sensi dell&apos;art. 28
                    GDPR L&apos;elenco aggiornato dei responsabili e degli
                    incaricati al trattamento &egrave; custodito presso la sede
                    legale del Titolare.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold">
              Quali Tipologie di Dati Personali Trattiamo
            </h2>
            <Card>
              <CardContent className="pt-6">
                <p className="mb-4">
                  Le tipologie di dati personali che raccogliamo dipendono dalla
                  finalit&agrave; per cui sono raccolti. In generale, possiamo
                  raccogliere direttamente le seguenti tipologie di dati
                  personali (in seguito &quot;Dati Personali&quot;):
                </p>
                <ul className="mb-4 list-disc space-y-2 pl-6">
                  <li className="text-base-content">
                    Quanto all&apos;Utente Professionale: i dati personali di
                    contatto del legale rappresentante o del referente (a titolo
                    esemplificativo e non esaustivo: nome, cognome, indirizzo di
                    posta elettronica, numero telefonico) forniti anche per il
                    tramite del modulo di registrazione sul sito;
                  </li>
                  <li className="text-base-content">
                    i dati personali direttamente forniti dall&apos;Utente
                    Professionale per il tramite di comunicazioni o di allegati
                    alle comunicazioni;
                  </li>
                  <li className="text-base-content">
                    dati d&apos;uso, di visualizzazione e tecnici, di
                    profilazione, ivi compresi l&apos;identificativo del
                    dispositivo o l&apos;indirizzo IP dell&apos;utente, il
                    momento in cui l&apos;utente visita il sito, gli indirizzi
                    in notazione URI (Uniform Resource Identifier) delle risorse
                    richieste, l&apos;orario della richiesta, il metodo
                    utilizzato nel sottoporre la richiesta al server, la
                    dimensione del file ottenuto in risposta, il codice numerico
                    indicante lo stato della risposta data dal server (buon
                    fine, errore, ecc.) ed altri parametri relativi al sistema
                    operativo e all&apos;ambiente informatico dell&apos;utente.
                  </li>
                </ul>
                <p className="mb-4">
                  Il trattamento ha ad oggetto anche le operazioni o il
                  complesso di operazioni concernenti dati raccolti anche
                  tramite utilizzo di cookie, la cui policy si richiama
                  integralmente, visualizzabile al seguente link
                  <a
                    href="https://www.welbemo.com/cookies"
                    className="text-blue-600 hover:underline"
                  >
                    {" "}
                    https://www.welbemo.com/cookies
                  </a>
                  .
                </p>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold">
              Perché Trattiamo i Suoi Dati Personali e Su Quali Basi Giuridiche
            </h2>
            <Card>
              <CardContent className="space-y-6 pt-6">
                <div>
                  <p className="mb-4">
                    Il trattamento dei Suoi Dati Personali da parte del Titolare
                    avviene:
                  </p>
                  <h3 className="mb-3 text-xl font-medium">
                    A) Senza il Suo consenso espresso (art. 6 lett. b) - f)
                    GDPR), per le seguenti finalità:
                  </h3>
                  <ul className="mb-4 list-disc space-y-2 pl-6">
                    <li className="text-base-content">
                      concludere contratti con il Titolare;
                    </li>
                    <li className="text-base-content">
                      adempiere agli obblighi precontrattuali, contrattuali e
                      fiscali derivanti da rapporti in essere;
                    </li>
                    <li className="text-base-content">
                      adempiere agli obblighi previsti dalla legge, da un
                      regolamento, dalla normativa comunitaria o da un ordine
                      dell&apos;Autorit&agrave;;
                    </li>
                    <li className="text-base-content">
                      perseguire un legittimo interesse del Titolare o di terzi,
                      a condizione che non prevalgano i suoi interessi o i Suoi
                      diritti e le libertà fondamentali che richiedono la
                      protezione dei dati personali (ad es. il diritto di difesa
                      in giudizio del Titolare);
                    </li>
                    <li className="text-base-content">
                      effettuare ricerca e/o analisi statistiche su dati
                      aggregati e anonimi relativi alle risposte al questionario
                      rilasciate dall&apos;Utente Semplice, senza dunque
                      possibilit&agrave; di identificare l&apos;Utente Semplice.
                    </li>
                  </ul>
                </div>
                <Separator />
                <div>
                  <h3 className="mb-3 text-xl font-medium">
                    B) Solo previo Suo specifico e distinto consenso (art. 6
                    lett. a) e art. 7 GDPR), per le seguenti finalità di
                    marketing:
                  </h3>
                  <ul className="mb-4 list-disc space-y-2 pl-6">
                    <li className="text-base-content">
                      inviare via e-mail, posta e/o sms e/o contatti telefonici,
                      newsletter, comunicazioni commerciali e/o materiale
                      pubblicitario su prodotti offerti dal Titolare e
                      rilevazione del grado di soddisfazione sulla qualità dei
                      servizi;
                    </li>
                    <li className="text-base-content">
                      inviare via e-mail, posta e/o sms e/o contatti telefonici,
                      inviti ad eventi organizzati dal Titolare o di cui il
                      Titolare è partner.
                    </li>
                  </ul>
                  <p className="mb-4">
                    Qualora Lei abbia negato il Suo consenso non sarà possibile
                    svolgere le predette attività sub B) e qualora Lei abbia
                    espresso il consenso alle attività di trattamento sub B)
                    avrà in ogni caso il diritto di revocare, in ogni momento,
                    il consenso dato.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold">
              Per Quanto Tempo Conserviamo e Trattiamo i Suoi Dati Personali
            </h2>
            <Card>
              <CardContent className="pt-6">
                <p className="mb-4">
                  I Suoi Dati Personali saranno trattati dal Titolare per il
                  solo periodo di tempo necessario al raggiungimento delle
                  finalità del trattamento di cui al precedente articolo 3,
                  dopodiché verranno conservati unicamente in esecuzione degli
                  obblighi di legge vigenti in materia, per finalità di tipo
                  amministrativo e/o per far valere o difendere un proprio
                  diritto e, comunque, non oltre i termini fissati dalla legge
                  per la prescrizione dei diritti.
                </p>
                <p>
                  In particolare, per finalità di marketing, i Suoi Dati
                  Personali saranno conservati dal Titolare al massimo per due
                  anni.
                </p>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold">
              Come Trattiamo i Suoi Dati Personali
            </h2>
            <Card>
              <CardContent className="pt-6">
                <p>
                  I Dati Personali sono sottoposti a trattamento elettronico e/o
                  automatizzato per il tempo necessario a conseguire gli scopi
                  per cui sono raccolti da parte del Titolare o da parte di
                  soggetti debitamente autorizzati e/o incaricati
                  all&apos;assolvimento di tali compiti, costantemente
                  identificati e/o nominati, opportunamente istruiti e resi
                  edotti dai vincoli imposti dalla legge, nonch&eacute; mediante
                  l&apos;impiego di misure di sicurezza atte a garantire la
                  tutela della riservatezza e ad evitare i rischi di perdita o
                  distruzione, di accessi non autorizzati, di trattamenti non
                  consentiti o non conformi alle finalit&agrave; di cui sopra.
                </p>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold">
              A Chi Possiamo Comunicare i Suoi Dati Personali
            </h2>
            <Card>
              <CardContent className="pt-6">
                <p className="mb-4">
                  Per le finalità sopra indicate i Suoi dati raccolti potranno
                  essere resi accessibili o comunicati:
                </p>
                <ul className="mb-4 list-disc space-y-2 pl-6">
                  <li className="text-base-content">
                    a dipendenti e collaboratori del Titolare, nella loro
                    qualit&agrave; di addetti autorizzati al trattamento,
                    nell&apos;ambito delle rispettive mansioni e in
                    conformit&agrave; alle istruzioni ricevute. Tali individui
                    sono comunque soggetti agli obblighi di
                    confidenzialit&agrave; e riservatezza;
                  </li>
                  <li className="text-base-content">
                    a terzi soggetti che svolgono attivit&agrave; in outsourcing
                    per conto del Titolare ai quali sono affidate talune
                    attivit&agrave;, o parte di esse, funzionali
                    all&apos;erogazione e alla distribuzione dei servizi offerti
                    tramite il sito (ad es. societ&agrave; di hosting,
                    programmatori, sistemisti e amministratori di database)
                    ovvero la cui attivit&agrave; sia connessa, strumentale o di
                    supporto a quella del Titolare (ad es. software gestionali
                    e/o di marketing in cloud);
                  </li>
                  <li className="text-base-content">
                    a tutti quei soggetti pubblici e/o privati, persone fisiche
                    e/o giuridiche (studi di consulenza legale, amministrativa e
                    fiscale, società di recupero credito, Uffici Giudiziari,
                    Camere di Commercio, Camere ed Uffici del Lavoro, ecc.),
                    qualora la comunicazione risulti necessaria o funzionale al
                    corretto adempimento degli obblighi contrattuali assunti,
                    nonché degli obblighi derivanti dalla legge;
                  </li>
                  <li className="text-base-content">
                    a tutti quei soggetti (ivi incluse le Pubbliche Autorità)
                    che hanno accesso ai dati personali in forza di
                    provvedimenti normativi o amministrativi;
                  </li>
                </ul>
                <p>
                  In ogni caso i Suoi dati personali raccolti non saranno
                  rivenduti o trasferiti a terzi per finalità di marketing e non
                  saranno oggetto di diffusione.
                </p>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold">
              Trasferimento dei Dati Personali Fuori dall&apos;Area UE
            </h2>
            <Card>
              <CardContent className="pt-6">
                <p>
                  La gestione e la conservazione dei Suoi Dati Personali
                  avverranno in Europa. Resta in ogni caso inteso che il
                  Titolare, ove si rendesse necessario, avrà facoltà di far
                  trattare i Suoi Dati Personali fuori dalla Area UE (EEA). In
                  tal caso, il Titolare assicura sin da ora che il trasferimento
                  dei dati extra-UE avverrà in conformità alle disposizioni di
                  legge applicabili stipulando, se necessario, accordi che
                  garantiscano un livello di protezione adeguato e/o adottando
                  le clausole contrattuali standard previste dalla Commissione
                  europea.
                </p>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold">Minori</h2>
            <Card>
              <CardContent className="pt-6">
                <p>
                  Questo sito e il Titolare non raccolgono intenzionalmente Dati
                  Personali riferiti ai minori di 18 anni. In conformit&agrave;
                  alle leggi applicabili, l&apos;esercente la
                  responsabilit&agrave; genitoriale deve fornire il consenso
                  alla raccolta dei Dati Personali del minore. Nel caso in cui
                  Dati Personali su minori fossero involontariamente registrate,
                  il Titolare le canceller&agrave; in modo tempestivo, su
                  richiesta dell&apos;esercente la responsabilit&agrave;
                  genitoriale.
                </p>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold">I Suoi Diritti</h2>
            <Card>
              <CardContent className="pt-6">
                <p className="mb-4">
                  Ai sensi degli artt. 15 e ss. del GDPR e della normativa
                  nazionale in tema di privacy e protezione dei dati personali
                  applicabile, Lei ha il diritto di:
                </p>
                <ol className="mb-4 list-decimal space-y-2 pl-6">
                  <li className="text-base-content">
                    ottenere dal Titolare la conferma che sia o meno in corso un
                    trattamento di dati personali che ti riguardano e in tal
                    caso, di ottenere l&apos;accesso ai dati personali e alle
                    seguenti informazioni:
                    <ul className="my-2 list-disc space-y-1 pl-6">
                      <li>le finalità del trattamento;</li>
                      <li>le categorie di dati personali in questione;</li>
                      <li>
                        i destinatari o le categorie di destinatari a cui i dati
                        personali sono stati o saranno comunicati, in
                        particolare se destinatari di paesi terzi o
                        organizzazioni internazionali;
                      </li>
                      <li>
                        quando possibile, il periodo di conservazione dei dati
                        personali previsto oppure, se non è possibile, i criteri
                        utilizzati per determinare tale periodo;
                      </li>
                      <li>
                        l&apos;esistenza del diritto dell&apos;interessato di
                        chiedere al titolare del trattamento la rettifica o la
                        cancellazione dei dati personali o la limitazione del
                        trattamento dei dati personali che lo riguardano o di
                        opporsi al loro trattamento;
                      </li>
                      <li>
                        il diritto di proporre reclamo a un&apos;autorit&agrave;
                        di controllo;
                      </li>
                      <li>
                        qualora i dati non siano raccolti presso
                        l&apos;interessato, tutte le informazioni disponibili
                        sulla loro origine;
                      </li>
                      <li>
                        l&apos;esistenza di un processo decisionale
                        automatizzato, compresa la profilazione.
                      </li>
                    </ul>
                  </li>
                  <li className="text-base-content">
                    Ottenere dal Titolare la rettifica dei dati personali
                    inesatti che lo riguardano senza ingiustificato ritardo.
                    Tenuto conto delle finalit&agrave; del trattamento,
                    l&apos;interessato ha il diritto di ottenere
                    l&apos;integrazione dei dati personali incompleti, anche
                    fornendo una dichiarazione integrativa.
                  </li>
                  <li className="text-base-content">
                    Ottenere dal Titolare la cancellazione dei dati personali
                    che lo riguardano senza ingiustificato ritardo e il Titolare
                    ha l&apos;obbligo di cancellare senza ingiustificato ritardo
                    i dati personali nei limiti e nei casi previsti dalla
                    vigente normativa.
                  </li>
                  <li className="text-base-content">
                    Ottenere dal Titolare la limitazione del trattamento.
                  </li>
                  <li className="text-base-content">
                    Ricevere in un formato strutturato, di uso comune e
                    leggibile da dispositivo automatico i dati personali che la
                    riguardano forniti al Titolare e ha il diritto alla
                    portabilità dei dati e dunque di trasmettere tali dati a un
                    altro titolare del trattamento senza impedimenti da parte
                    del titolare del trattamento cui li ha forniti qualora il
                    trattamento si basi sul consenso o su un contratto e il
                    trattamento sia effettuato con mezzi automatizzati.
                  </li>
                  <li className="text-base-content">
                    Opporsi in qualsiasi momento, per motivi connessi alla sua
                    situazione particolare, al trattamento dei dati personali
                    che la riguardano se il trattamento &egrave; necessario per
                    l&apos;esecuzione di un compito di interesse pubblico o
                    connesso all&apos;esercizio di pubblici poteri di cui
                    &egrave; investito il Titolare o il trattamento &egrave;
                    necessario per il perseguimento del legittimo interesse del
                    Titolare o di terzi.
                  </li>
                  <li className="text-base-content">
                    Qualora ritenga che i Suoi diritti siano stati violati dal
                    Titolare, proporre reclamo all&apos;Autorit&agrave; Garante
                    per la protezione dei dati personali (Piazza Venezia 11,
                    00187 Roma (RM) - www.garanteprivacy.it) e/o ad altra
                    autorit&agrave; di controllo competente in forza del GDPR
                  </li>
                </ol>
                <p className="mb-4">
                  Il Titolare a seguito dell&apos;esercizio dei diritti di cui
                  ai punti 2), 3) e 4) comunica a ciascuno dei destinatari cui
                  sono stati trasmessi i dati personali le eventuali rettifiche
                  o cancellazioni o limitazioni del trattamento nei limiti e
                  nelle forme previste dalla vigente normativa.
                </p>
                <p>
                  Per esercitare i diritti sopra elencati verso il titolare, Lei
                  dovr&agrave; presentare richiesta scritta inviando una
                  raccomandata a/r all&apos;indirizzo Via G. Quarello, 15A,
                  10135 Torino TO ovvero una comunicazione a mezzo e- mail al
                  seguente indirizzo privacy@welbemo.com .
                </p>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold">
              Cosa Accade in Caso di Modifica alla Privacy Policy
            </h2>
            <Card>
              <CardContent className="pt-6">
                <p className="mb-4 text-base-content/80">
                  La presente informativa potrà essere, in qualsiasi momento,
                  modificata e/o aggiornata. Qualora il Titolare intenda
                  trattare i Suoi Dati Personali per finalità diverse rispetto a
                  quelle previste al precedente art. 3, si impegna a fornirLe,
                  prima di tale ulteriore trattamento, adeguate informazioni in
                  merito a tali diverse finalità e di effettuare tale ulteriore
                  trattamento nel rispetto della normativa vigente raccogliendo
                  ove necessario il Suo specifico consenso.
                </p>
                <p className="text-base-content/80">
                  La presente Privacy policy è stata pubblicata il 09/03/2025.
                  Eventuali aggiornamenti saranno pubblicati in questa pagina.
                </p>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}
