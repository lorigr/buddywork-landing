export const inail: EvaluationQuiz = {
  quiz_id: "INAIL",
  title: "INAIL",
  description: "",
  computeScore: "sum",
  evaluationLabels: [
    {
      label_text: "Non rilevante",
      label_value: 0,
      label_color: "green",
    },
    {
      label_text: "Medio",
      label_value: 59,
      label_color: "orange",
    },
    {
      label_text: "Alto",
      label_value: 91,
      label_color: "red",
    },
  ],
  areas: [
    {
      area_id: "1",
      area_text: "Area Contenuto del lavoro",
      area_description: "",
      computeAreaScore: "mean",
      evaluationAreaLabels: [
        {
          label_text: "Non Rilevante",
          label_value: 0,
          label_color: "green",
        },
        {
          label_text: "Medio",
          label_value: 24,
          label_color: "orange",
        },
        {
          label_text: "Alto",
          label_value: 44,
          label_color: "red",
        },
      ],
      sections: [
        {
          section_id: "1.1",
          section_text: "Ambiente di lavoro ed attrezzature di lavoro",
          section_description: "",
          computeSectionScore: "scaled_mean",
          evaluationSectionLabels: [
            {
              label_text: "Non Rilevante",
              label_value: 0,
              label_color: "green",
            },
            {
              label_text: "Medio",
              label_value: 23,
              label_color: "orange",
            },
            {
              label_text: "Alto",
              label_value: 46,
              label_color: "red",
            },
          ],
          questions: [
            {
              question_id: "1.1.1",
              question_text:
                "Esposizione a rumore superiore al secondo livello d\u2019azione",
              description:
                "LEX > 85 dB(A) e Ppeak > 140 Pa (137 dB(C) riferito a 20 \u03bcPa)",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.1.2",
              question_text:
                "Inadeguato confort acustico (ambiente non industriale)",
              description:
                "Fonti di rumore estraneo alle normali attivit\u00e0 di ufficio. Ambienti rumorosi.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.1.3",
              question_text: "Rischio cancerogeno/chimico non irrilevante",
              description:
                "Esposizione a rischio cancerogeno. Esposizione a rischio chimico non basso per la sicurezza o non irrilevante per la salute dei lavoratori",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.1.4",
              question_text: "Microclima adeguato",
              description:
                "Aria condizionata, riscaldamento, assenza di stress termico",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "1.1.5",
              question_text:
                "Adeguato illuminamento con particolare riguardo alle attivit\u00e0 ad elevato impegno visivo (VDT, lavori fini, ecc.)",
              description:
                "Buona luce naturale ma con possibilit\u00e0 di schermatura, regolare ed efficiente impianto di luce artificiale",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "1.1.6",
              question_text: "Rischio movimentazione manuale dei carichi",
              description:
                "Attivit\u00e0 che espone a movimentazione manuale dei carichi con Lifting Index > 1 (ove applicabile)",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.1.7",
              question_text: "Disponibilit\u00e0 adeguati e confortevoli DPI",
              description:
                "Presenza di DPI idonei rispetto alla lavorazione effettuata.\n(se non previsti segnare SI)",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "1.1.8",
              question_text:
                "Lavoro a rischio di aggressione fisica/lavoro solitario",
              description:
                "Lavoro notturno, solitario, con rischio di aggressione fisica da parte dell\u2019utenza.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.1.9",
              question_text:
                "Segnaletica di sicurezza chiara, immediata e pertinente ai rischi",
              description:
                "Presenza di segnaletica di sicurezza adeguata ai rischi.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "1.1.10",
              question_text:
                "Esposizione a vibrazione superiore al valore d\u2019azione giornaliero",
              description:
                "a) per le vibrazioni trasmesse al sistema mano-braccio: 2,5 m/s2\nb) per le vibrazioni trasmesse al corpo intero: 0,5 m/s2",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.1.11",
              question_text: "Adeguata manutenzione macchine ed attrezzature",
              description:
                "Presenza di manutenzione periodica. Libretto di manutenzione per le attrezzature.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "1.1.12",
              question_text:
                "Esposizione a radiazioni ionizzanti e/o non ionizzanti",
              description: "",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.1.13",
              question_text: "Esposizione a rischio biologico",
              description:
                "Esposizione deliberata o potenziale ad agenti biologici.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
          ],
        },
        {
          section_id: "1.2",
          section_text: "Pianificazione dei compiti",
          section_description: "",
          computeSectionScore: "scaled_mean",
          evaluationSectionLabels: [
            {
              label_text: "Non Rilevante",
              label_value: 0,
              label_color: "green",
            },
            {
              label_text: "Medio",
              label_value: 50,
              label_color: "orange",
            },
            {
              label_text: "Alto",
              label_value: 83,
              label_color: "red",
            },
          ],
          questions: [
            {
              question_id: "1.2.1",
              question_text: "Il lavoro subisce frequenti interruzioni",
              description:
                "Il lavoratore viene distratto frequentemente e deve interrompere il proprio compito per: telefonate, interferenze\nda parte dell\u2019utenza, improvviso o non programmato utilizzo degli spazi per altre attivit\u00e0 che hanno la priorit\u00e0.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.2.2",
              question_text:
                "Adeguatezza delle risorse strumentali necessarie allo svolgimento dei compiti",
              description:
                "Il lavoratore ha a disposizione strumenti adeguati al raggiungimento del proprio compito nei tempi prefissati (ad esempio: attrezzature, dispositivi, computer/software, stampanti, fotocopiatrici ecc.).",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "1.2.3",
              question_text:
                "\u00c8 presente un lavoro caratterizzato da alta monotonia",
              description:
                "Il lavoro \u00e8 ripetitivo e non prevede l\u2019alternanza con altri compiti o attivit\u00e0 che richiedono diverso livello di\nattenzione.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.2.4",
              question_text:
                "Lo svolgimento della mansione richiede di eseguire pi\u00f9 compiti contemporaneamente",
              description:
                "Il normale svolgimento del compito prevede la gestione in parallelo di due o pi\u00f9 attivit\u00e0. Lo svolgimento di\nuna funzione pu\u00f2 richiedere interruzione e successiva ripresa dell\u2019altra.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.2.5",
              question_text: "Chiara definizione dei compiti",
              description:
                "Esiste un documento/procedura per la descrizione chiara del compito di ogni lavoratore, il quale \u00e8 posto\nnelle condizioni di conoscere il proprio compito e quello dei colleghi la cui funzione \u00e8 strettamente legata\n(ad esempio: job description, affiancamento, ecc.).",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "1.2.6",
              question_text:
                "Adeguatezza delle risorse umane necessarie allo svolgimento dei compiti",
              description:
                "Il numero e le competenze dei lavoratori \u00e8 adeguato rispetto ai compiti ed alle richieste attese. Sono stati\nsostituiti adeguatamente i lavoratori fuoriusciti con altri di pari funzione.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
          ],
        },
        {
          section_id: "1.3",
          section_text: "Carico di lavoro - Ritmo di lavoro",
          section_description: "",
          computeSectionScore: "scaled_mean",
          evaluationSectionLabels: [
            {
              label_text: "Non Rilevante",
              label_value: 0,
              label_color: "green",
            },
            {
              label_text: "Medio",
              label_value: 33,
              label_color: "orange",
            },
            {
              label_text: "Alto",
              label_value: 55,
              label_color: "red",
            },
          ],
          questions: [
            {
              question_id: "1.3.1",
              question_text:
                "I lavoratori hanno autonomia nella esecuzione dei compiti",
              description:
                "I lavoratori possono decidere il carico di lavoro nel tempo assegnato.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "1.3.2",
              question_text:
                "Ci sono frequenti variazioni imprevedibili della quantit\u00e0 di lavoro",
              description:
                "La maggior parte dell\u2019attivit\u00e0 dipende da altro o altri quindi non \u00e8 possibile pianificare il carico di lavoro.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.3.3",
              question_text:
                "Vi \u00e8 assenza di attivit\u00e0 per lunghi periodi nel turno lavorativo",
              description:
                "Vi sono \u2018tempi morti\u2019 estesi e ripetuti durante il turno lavorativo e non \u00e8 previsto un compito secondario da\nsvolgere nei tempi di attesa.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.3.4",
              question_text:
                "\u00c8 presente un lavoro caratterizzato da alta ripetitivit\u00e0",
              description:
                "Lavori con compiti ciclici che comportano l\u2019esecuzione dello stesso movimento (o breve insieme di movimenti) degli arti superiori a distanza di pochi secondi oppure la ripetizione di un ciclo di movimenti per pi\u00f9\ndi 2 volte al minuto per almeno 2 ore complessive nel turno lavorativo senza un adeguato periodo di recupero oltre 60 minuti.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.3.5",
              question_text:
                "Il ritmo lavorativo per l\u2019esecuzione del compito \u00e8 prefissato",
              description:
                "Esiste un tempo predeterminato per ogni prestazione o compito a cui occorre conformarsi.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.3.6",
              question_text:
                "Il lavoratore non pu\u00f2 agire sul ritmo della macchina",
              description:
                "Tutte le situazioni in cui si lavora secondo ritmi imposti da attrezzature e strumentazioni.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.3.7",
              question_text: "I lavoratori devono prendere decisioni rapide",
              description:
                "I lavoratori hanno un carico di responsabilit\u00e0 quando devono prendere decisioni rapide e non possono\nconfrontarsi o chiedere Indicazioni al diretto superiore, dirigente o preposto.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.3.8",
              question_text:
                "Lavoro con utilizzo di macchine ed attrezzature ad alto rischio",
              description: "Riferimento all\u2019allegato IV d.lgs. 17/2010.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.3.9",
              question_text:
                "Lavoro con elevata responsabilit\u00e0 per terzi, impianti e produzione",
              description:
                "I lavoratori eseguono compiti di responsabilit\u00e0 la cui errata esecuzione pu\u00f2 danneggiare l\u2019azienda, l\u2019utenza e/o il territorio.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
          ],
        },
        {
          section_id: "1.4",
          section_text: "Orario di lavoro",
          section_description: "",
          computeSectionScore: "scaled_mean",
          evaluationSectionLabels: [
            {
              label_text: "Non Rilevante",
              label_value: 0,
              label_color: "green",
            },
            {
              label_text: "Medio",
              label_value: 38,
              label_color: "orange",
            },
            {
              label_text: "Alto",
              label_value: 75,
              label_color: "red",
            },
          ],
          questions: [
            {
              question_id: "1.4.1",
              question_text:
                "\u00c8 presente regolarmente un orario lavorativo superiore alle 8 ore",
              description:
                "Il lavoratore prolunga frequentemente (pi\u00f9 volte alla settimana) il proprio orario di lavoro per esigenze connesse\nal turno o alle prestazioni. L\u2019indicatore fa riferimento alla soglia di 8 ore in quanto tipologia di orario maggiormente diffusa nel lavoro dipendente. nei casi in cui tale valore soglia non \u00e8 applicabile, fare riferimento alla tipologia\ndi orario prevista da contratto.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.4.2",
              question_text: "Viene abitualmente svolto lavoro straordinario",
              description:
                "Il personale lavora complessivamente un numero di ore maggiori di quante previste dal contratto e senza\npoterle recuperare.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.4.3",
              question_text:
                "\u00c8 presente orario di lavoro rigido (non flessibile)",
              description:
                "Non c\u2019\u00e8 flessibilit\u00e0 nell\u2019orario di entrata/uscita in azienda.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.4.4",
              question_text:
                "La programmazione dell\u2019orario varia frequentemente",
              description:
                "La programmazione dell\u2019orario di lavoro non \u00e8 stabile in quanto spesso sono richiesti cambiamenti senza\nuna pianificazione regolare.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.4.5",
              question_text: "Le pause di lavoro sono chiaramente definite",
              description:
                "I tempi per le pause fisiologiche sono prefissati o flessibili, ma in ogni caso usufruibili.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "1.4.6",
              question_text: "\u00c8 presente il lavoro a turni",
              description:
                "Abituale lavoro su turni come previsto dalla normativa vigente e da contratto collettivo nazionale.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.4.7",
              question_text: "\u00c8 abituale il lavoro a turni notturni",
              description:
                "Abituale lavoro notturno come da contratto collettivo nazionale.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "1.4.8",
              question_text:
                "\u00c8 presente il turno notturno fisso o a rotazione",
              description:
                "\u00c8 previsto lavoro notturno fisso o a frequente rotazione (alternanza mattina/pomeriggio/notte).",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      area_id: "2",
      area_text: "Area Contesto del lavoro",
      area_description: "",
      computeAreaScore: "contesto",
      evaluationAreaLabels: [
        {
          label_text: "Non Rilevante",
          label_value: 0,
          label_color: "green",
        },
        {
          label_text: "Medio",
          label_value: 38,
          label_color: "orange",
        },
        {
          label_text: "Alto",
          label_value: 54,
          label_color: "red",
        },
      ],
      sections: [
        {
          section_id: "2.1",
          section_text: "Funzione e cultura organizzativa",
          section_description: "",
          computeSectionScore: "scaled_mean",
          evaluationSectionLabels: [
            {
              label_text: "Non Rilevante",
              label_value: 0,
              label_color: "green",
            },
            {
              label_text: "Medio",
              label_value: 45,
              label_color: "orange",
            },
            {
              label_text: "Alto",
              label_value: 73,
              label_color: "red",
            },
          ],
          questions: [
            {
              question_id: "2.1.1",
              question_text: "Diffusione organigramma aziendale",
              description:
                "L'organigramma \u00e8 lo schema o rappresentazione grafico-descrittiva della struttura dell\u2019azienda, delle funzioni e delle attivit\u00e0 (es. disponibilit\u00e0 e diffusione dell\u2019organigramma sul sito o intranet aziendale, circolare specifica ecc.).",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.1.2",
              question_text: "Presenza di procedure aziendali",
              description:
                "La procedura \u00e8 un\u2019indicazione formalizzata dei processi lavorativi dell\u2019azienda e contiene le modalit\u00e0 che\ndevono essere adottate nelle varie fasi di un\u2019attivit\u00e0.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.1.3",
              question_text:
                "Diffusione delle procedure aziendali ai lavoratori",
              description:
                "\u00c8 presente un piano di informazione e diffusione delle procedure ai lavoratori attraverso intranet, pubblicazioni aziendali, bacheche, corsi di formazione ecc. anche in relazione a cambiamenti strutturali e/o organizzativi.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.1.4",
              question_text:
                "Diffusione degli obiettivi aziendali ai lavoratori",
              description:
                "Gli obiettivi aziendali a lungo e medio termine, come anche gli obiettivi di budget (che possono riguardare\nl\u2019azienda o la partizione organizzativa), sono comunicati ai lavoratori attraverso documentazione specifica\no riunioni di staff e in occasione della chiusura o apertura d\u2019anno.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.1.5",
              question_text:
                "Presenza di un sistema di gestione della sicurezza aziendale",
              description:
                "Il sistema di gestione della sicurezza (SGS) definisce le modalit\u00e0 per individuare, all\u2019interno della struttura\norganizzativa aziendale, le responsabilit\u00e0, le procedure, i processi e le risorse per la realizzazione della politica aziendale di prevenzione, nel rispetto delle norme di salute e sicurezza vigenti.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.1.6",
              question_text:
                "Presenza di un sistema di comunicazione aziendale (bacheca, internet, busta paga, volantini, ecc.)",
              description:
                "Presenza di sistemi di comunicazione aziendali che permettano di raggiungere tutti i lavoratori con informazioni di tipo operativo, organizzativo, gestionale.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.1.7",
              question_text:
                "Effettuazione riunioni/incontri tra dirigenti e lavoratori",
              description:
                "Presenza di momenti di comunicazione strutturati e periodici tra tutti i lavoratori ed i loro superiori diretti\nper comunicazione, aggiornamento, risoluzione di problemi, passaggio di consegne, ecc.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.1.8",
              question_text:
                "Presenza di un piano formativo per la crescita professionale dei lavoratori",
              description:
                "Esiste un progetto di formazione, per lo sviluppo/aggiornamento delle competenze professionali, accessibile a\ntutti i lavoratori, oltre alla formazione obbligatoria per legge.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.1.9",
              question_text:
                "Presenza di momenti di comunicazione dell\u2019azienda a tutto il personale",
              description:
                "Presenza di momenti di comunicazione e informazione del datore di lavoro e della direzione aziendale al\npersonale (chiusura/apertura dell\u2019anno, ecc.).",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.1.10",
              question_text:
                "Presenza di codice etico e/o di comportamento (esclusi codici disciplinari)",
              description:
                "Atto aziendale che indica l\u2019esplicita volont\u00e0 del datore di lavoro di contrastare condizioni di molestie, discriminazioni, conflitti.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.1.11",
              question_text:
                "Identificazione di un referente per l'ascolto e la gestione dei casi di disagio lavorativo",
              description:
                "Esiste una persona o ufficio, identificato per le funzioni di ascolto e gestione delle condizioni di disagio al\nlavoro.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
          ],
        },
        {
          section_id: "2.2",
          section_text: "Ruolo nell\u2019ambito dell\u2019organizzazione",
          section_description: "",
          computeSectionScore: "scaled_mean",
          evaluationSectionLabels: [
            {
              label_text: "Non Rilevante",
              label_value: 0,
              label_color: "green",
            },
            {
              label_text: "Medio",
              label_value: 50,
              label_color: "orange",
            },
            {
              label_text: "Alto",
              label_value: 75,
              label_color: "red",
            },
          ],
          questions: [
            {
              question_id: "2.2.1",
              question_text:
                "I lavoratori conoscono la linea gerarchica aziendale",
              description:
                "I lavoratori conoscono l\u2019ordine in cui il potere \u00e8 esercitato e delegato: il datore di lavoro, i dirigenti, i preposti.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.2.2",
              question_text: "I ruoli sono chiaramente definiti",
              description:
                "I lavoratori sono a conoscenza dell\u2019attivit\u00e0 che devono svolgere e del ruolo che esercitano nei confronti di\ncolleghi e superiori.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.2.3",
              question_text:
                "Vi \u00e8 una sovrapposizione di ruoli differenti sulle stesse persone (capo turno/preposto/responsabile qualit\u00e0, ecc.)",
              description:
                "Ci sono lavoratori che ricoprono pi\u00f9 ruoli contemporaneamente.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "2.2.4",
              question_text:
                "Accade di frequente che i dirigenti/preposti forniscano informazioni contrastanti circa il lavoro da svolgere",
              description:
                "Si sono verificati errori o incomprensioni per mancata condivisione delle informazioni tra dirigenti e preposti o per confusione nella linea gerarchica aziendale.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
          ],
        },
        {
          section_id: "2.3",
          section_text: "Evoluzione di carriera",
          section_description: "",
          computeSectionScore: "scaled_mean",
          evaluationSectionLabels: [
            {
              label_text: "Non Rilevante",
              label_value: 0,
              label_color: "green",
            },
            {
              label_text: "Medio",
              label_value: 67,
              label_color: "orange",
            },
            {
              label_text: "Alto",
              label_value: 100,
              label_color: "red",
            },
          ],
          questions: [
            {
              question_id: "2.3.1",
              question_text:
                "Sono definiti i criteri per l\u2019avanzamento di carriera",
              description:
                "Verificare quanto previsto nei contratti e negli accordi aziendali in riferimento alla progressione di carriera\n(es. tempi di assunzione, incarichi, passaggi di fascia, ecc.)\nFornire indicazioni in nota se i criteri sono definiti ma non applicati (causa \u2018tagli\u2019, assenza concorsi, ecc.).",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.3.2",
              question_text:
                "Esistono sistemi di valutazione dei dirigenti/capi in relazione alla corretta gestione del personale subordinato",
              description:
                "I dirigenti sono valutati in merito alla loro capacit\u00e0 di gestione del personale in riferimento ad esempio alle\nassenze, richieste di trasferimento, conflitti, prestazioni e produttivit\u00e0, ecc.\nFornire Indicazioni nelle note sui criteri valutativi utilizzati.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.3.3",
              question_text:
                "Esistono sistemi di verifica del raggiungimento degli obiettivi di sicurezza",
              description:
                "I dirigenti e i lavoratori sono valutati in merito all\u2019utilizzo dei DPI, utilizzo delle attrezzature mediche, rispetto delle regole della salute e sicurezza.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
          ],
        },
        {
          section_id: "2.4",
          section_text: "Autonomia decisionale - Controllo del lavoro",
          section_description: "",
          computeSectionScore: "scaled_mean",
          evaluationSectionLabels: [
            {
              label_text: "Non Rilevante",
              label_value: 0,
              label_color: "green",
            },
            {
              label_text: "Medio",
              label_value: 60,
              label_color: "orange",
            },
            {
              label_text: "Alto",
              label_value: 80,
              label_color: "red",
            },
          ],
          questions: [
            {
              question_id: "2.4.1",
              question_text:
                "Il lavoro dipende da compiti precedentemente svolti da altri",
              description:
                "L\u2019attivit\u00e0 dei lavoratori dipende dai tempi e dalle modalit\u00e0 di consegna di altre strutture, partizioni, uffici, ecc.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
            {
              question_id: "2.4.2",
              question_text:
                "I lavoratori hanno sufficiente autonomia per l'esecuzione dei compiti",
              description:
                "I lavoratori possono decidere, almeno in parte, l\u2019ordine e/o le modalit\u00e0 di esecuzione del lavoro assegnato.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.4.3",
              question_text:
                "I lavoratori hanno a disposizione le informazioni sulle decisioni aziendali relative al gruppo di lavoro",
              description:
                "I lavoratori sono messi a conoscenza degli obiettivi e della funzione specifici che l\u2019azienda attribuisce al\ngruppo di cui fanno parte e delle motivazioni sottostanti le decisioni che li riguardano.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.4.4",
              question_text:
                "Sono predisposti strumenti di partecipazione decisionale dei lavoratori alle scelte aziendali",
              description:
                "I lavoratori vengono sentiti prima di assumere decisioni che riguardano il gruppo di appartenenza. Inoltre, i lavoratori possono fare proposte di miglioramento ai loro dirigenti.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.4.5",
              question_text:
                "Sono presenti rigidi protocolli di supervisione sul lavoro svolto",
              description:
                "Il lavoro viene controllato da altri, verificandone rigidamente tempi e risultati.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
          ],
        },
        {
          section_id: "2.5",
          section_text: "Rapporti interpersonali sul lavoro",
          section_description: "",
          computeSectionScore: "scaled_mean",
          evaluationSectionLabels: [
            {
              label_text: "Non Rilevante",
              label_value: 0,
              label_color: "green",
            },
            {
              label_text: "Medio",
              label_value: 67,
              label_color: "orange",
            },
            {
              label_text: "Alto",
              label_value: 100,
              label_color: "red",
            },
          ],
          questions: [
            {
              question_id: "2.5.1",
              question_text:
                "Possibilit\u00e0 di comunicare con i dirigenti di grado superiore da parte dei lavoratori",
              description:
                "Ogni lavoratore ha la possibilit\u00e0 di comunicare con il proprio dirigente o diretto supervisore (ad esempio: momenti di incontro con giorni ed orari calendarizzati, disponibilit\u00e0 per colloqui telefonici o comunicazioni via email).",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.5.2",
              question_text:
                "Vengono gestiti eventuali comportamenti prevaricatori o illeciti da parte dei superiori e dei colleghi",
              description:
                "In caso di comportamenti illeciti o prevaricatori del superiore o dei colleghi, il lavoratore ha la possibilit\u00e0 di riferirsi al datore di lavoro o ad una figura di riferimento individuata dall\u2019azienda.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.5.3",
              question_text:
                "Vi \u00e8 la segnalazione frequente di conflitti / litigi",
              description:
                "Ci sono diverse condizioni di conflitto tra i lavoratori che si trascinano da tempo e sono conosciute da tutti.",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
              ],
            },
          ],
        },
        {
          section_id: "2.6",
          section_text: "Interfaccia casa - lavoro",
          section_description: "",
          computeSectionScore: "four",
          evaluationSectionLabels: [
            {
              label_text: "-4",
              label_value: -4,
              label_color: "red",
            },
            {
              label_text: "0",
              label_value: 0,
              label_color: "green",
            },
          ],
          questions: [
            {
              question_id: "2.6.1",
              question_text:
                "Possibilit\u00e0 di effettuare la pausa pasto in luogo adeguato - mensa aziendale",
              description: "",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.6.2",
              question_text: "Possibilit\u00e0 di orario flessibile",
              description: "",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.6.3",
              question_text:
                "Possibilit\u00e0 di raggiungere il posto di lavoro con mezzi pubblici/navetta dell'impresa",
              description: "",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
            {
              question_id: "2.6.4",
              question_text:
                "Possibilit\u00e0 di svolgere lavoro part-time verticale/orizzontale",
              description: "",
              answers: [
                {
                  answer_text: "Si",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "No",
                  answer_value: 1,
                  scale_text: "1",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      area_id: "3",
      area_text: "Area Eventi sentinella",
      area_description: "",
      computeAreaScore: "sentinella",
      evaluationAreaLabels: [
        // questi sono i punteggi che si ottenfgono dopo le somme, per i punteggi da asseghnare alle sezioni gurdare il documento di riferimento
        {
          label_text: "Non Rilevante",
          label_value: 0,
          label_color: "green",
        },
        {
          label_text: "Medio",
          label_value: 5,
          label_color: "orange",
        },
        {
          label_text: "Alto",
          label_value: 16,
          label_color: "red",
        },
      ],
      sections: [
        {
          section_id: "3.1",
          section_text: "",
          section_description: "",
          computeSectionScore: "sum",
          evaluationSectionLabels: [
            {
              label_text: "Punteggio sommato",
              label_value: 0,
              label_color: "white",
            },
          ],
          questions: [
            {
              question_id: "3.1.1",
              question_text: "% indici infortunistici",
              description:
                "Numeratore: \u00e8 dato dal numero di infortuni di tutti i lavoratori del gruppo omogeneo avvenuti nell\u2019intervallo di tempo considerato. Si conta il numero di eventi infortunistici e non i giorni di assenza, includendo anche gli infortuni \u2018in itinere\u2019 in caso di lavoro a turni.\n\nDenominatore: \u00e8 dato dal numero di lavoratori del gruppo omogeneo. In caso di variazioni nell\u2019arco dell\u2019anno si\nutilizza la media tra il numero di lavoratori al 1 gennaio e quelli al 31 dicembre.",
              answers: [
                {
                  answer_text: "Diminuito",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "Inalterato",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "Aumentato",
                  answer_value: 4,
                  scale_text: "4",
                },
              ],
            },
            {
              question_id: "3.1.2",
              question_text: "% assenza per malattia",
              description:
                "Sono esclusi: i giorni di assenza per maternit\u00e0 e allattamento, in quanto non si configurano come malattia.\n\nNumeratore: \u00e8 dato dal numero di giorni di assenza dal lavoro per malattia di tutti i lavoratori del gruppo omogeneo nell\u2019intervallo di tempo considerato.\n\nDenominatore: \u00e8 dato dal numero di lavoratori del gruppo omogeneo. In caso di variazioni nell\u2019arco dell\u2019anno si\nutilizza la media tra il numero di lavoratori al 1 gennaio e quelli al 31 dicembre.",
              answers: [
                {
                  answer_text: "Diminuito",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "Inalterato",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "Aumentato",
                  answer_value: 4,
                  scale_text: "4",
                },
              ],
            },
            {
              question_id: "3.1.3",
              question_text: "% assenze dal lavoro",
              description:
                "(es. malattia figlio; periodi di aspettativa per motivi personali; assenze ingiustificate; mancato rispetto dell\u2019orario minimo di lavoro per ritardi, uscite anticipate, ecc.).\n\nNon sono da considerare assenze quelle previste per lo sviluppo delle competenze (es. formazione), quelle legate\nad agitazioni di carattere sindacale e/o ad assemblee autorizzate, quelle relative alla maternit\u00e0 e all\u2019allattamento.\n\nNumeratore: \u00e8 dato dal numero di ore lavorative perse da tutti i lavoratori del gruppo omogeneo nell\u2019intervallo di\ntempo considerato.\n\nDenominatore: \u00e8 dato dal numero di ore lavorabili da tutti i lavoratori del gruppo omogeneo. ",
              answers: [
                {
                  answer_text: "Diminuito",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "Inalterato",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "Aumentato",
                  answer_value: 4,
                  scale_text: "4",
                },
              ],
            },
            {
              question_id: "3.1.4",
              question_text: "% ferie non godute",
              description:
                "Intese come il numero di giorni di ferie effettivamente maturati, non goduti e che non possono essere pi\u00f9 utilizzati in quanto trascorso il periodo previsto dalla legge per la loro fruizione.\n\nNumeratore: \u00e8 dato dal numero di giorni di ferie non goduti da tutti i lavoratori del gruppo omogeneo nell\u2019intervallo di tempo considerato, indipendentemente dall\u2019anno solare in cui le ferie sono maturate.\n\nDenominatore: \u00e8 dato dal numero di giorni di ferie previsti per tutti i lavoratori del gruppo omogeneo fino ad un\nmassimale di quelle maturate.",
              answers: [
                {
                  answer_text: "Diminuito",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "Inalterato",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "Aumentato",
                  answer_value: 4,
                  scale_text: "4",
                },
              ],
            },
            {
              question_id: "3.1.5",
              question_text: "% trasferimenti richiesti dal personale",
              description:
                "Numeratore: \u00e8 dato dal numero di domande di trasferimento dalla propria partizione organizzativa (accolte e\nnon accolte), nell\u2019ambito della stessa azienda, presentate dai lavoratori del gruppo omogeneo nell\u2019intervallo di\ntempo considerato.\n\nDenominatore: \u00e8 dato dal numero di lavoratori del gruppo omogeneo. In caso di variazioni nell\u2019arco dell\u2019anno si\nutilizza la media tra il numero di lavoratori al 1 gennaio e quelli al 31 dicembre.",
              answers: [
                {
                  answer_text: "Diminuito",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "Inalterato",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "Aumentato",
                  answer_value: 4,
                  scale_text: "4",
                },
              ],
            },
            {
              question_id: "3.1.6",
              question_text:
                "% rotazione del personale (usciti/entrati dall'azienda)",
              description:
                "L\u2019indicatore descrive il fenomeno del turnover e misura i movimenti effettuati dai lavoratori in termini di entrata e uscita, anche nel caso in cui uno stesso lavoratore dovesse assentarsi e rientrare (ad esempio: personale comandato) nell\u2019arco dello stesso anno.\n\nNumeratore: \u00e8 dato dal numero di entrati + il numero di usciti nel/dal Gruppo omogeneo nell\u2019intervallo di tempo considerato.\n\nDenominatore: \u00e8 dato dal numero di lavoratori del Gruppo omogeneo. In caso di variazioni nell\u2019arco dell\u2019anno si utilizza la media tra il numero di lavoratori al 1 gennaio e quelli al 31 dicembre.",
              answers: [
                {
                  answer_text: "Diminuito",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "Inalterato",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "Aumentato",
                  answer_value: 4,
                  scale_text: "4",
                },
              ],
            },
            {
              question_id: "3.1.7",
              question_text: "% procedimenti, sanzioni disciplinari",
              description:
                "Numeratore: \u00e8 dato dal numero di provvedimenti disciplinari presi dall\u2019azienda a diversi livelli nei confronti dei lavoratori del gruppo omogeneo nell\u2019intervallo di tempo considerato.\n\nDenominatore: \u00e8 dato dal numero di lavoratori del Gruppo omogeneo. In caso di variazioni nell\u2019arco dell\u2019anno si\nutilizza la media tra il numero di lavoratori al 1 gennaio e quelli al 31 dicembre.",
              answers: [
                {
                  answer_text: "Diminuito",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "Inalterato",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "Aumentato",
                  answer_value: 4,
                  scale_text: "4",
                },
              ],
            },
            {
              question_id: "3.1.8",
              question_text:
                "% richieste visite mediche straordinarie medico competente",
              description:
                "Numeratore: \u00e8 dato dal numero di richieste di visita medica ex art. 41 comma 2 lettera c) del d.lgs 81/2008 e s.m.i., presentate dai lavoratori del gruppo omogeneo nell\u2019intervallo di tempo considerato.\n\nDenominatore: \u00e8 dato dal numero di lavoratori del Gruppo omogeneo. In caso di variazioni nell\u2019arco dell\u2019anno si utilizza la media tra il numero di lavoratori al 1 gennaio e quelli al 31 dicembre.",
              answers: [
                {
                  answer_text: "Diminuito",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "Inalterato",
                  answer_value: 1,
                  scale_text: "1",
                },
                {
                  answer_text: "Aumentato",
                  answer_value: 4,
                  scale_text: "4",
                },
              ],
            },
            {
              question_id: "3.1.9",
              question_text:
                "Segnalazioni formalizzate di lamentele dei lavoratori all'azienda o al medico competente",
              description: "",
              answers: [
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "Si",
                  answer_value: 4,
                  scale_text: "4",
                },
              ],
            },
            {
              question_id: "3.1.10",
              question_text:
                "Istanze giudiziarie per licenziamento, demansionamento, molestie morali e/o sessuali",
              description: "",
              answers: [
                {
                  answer_text: "No",
                  answer_value: 0,
                  scale_text: "0",
                },
                {
                  answer_text: "Si",
                  answer_value: 4,
                  scale_text: "4",
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
