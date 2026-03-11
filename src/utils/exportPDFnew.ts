import { quiz_inail, QuizEvaluationSaved } from "@/static/evaluation_quiz";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { toast } from "sonner";
import { fetchCompanyName } from "@/fetch/admin/company";
import { fetchAnswers } from "@/fetch/admin/evaluation";

export async function exportPDFnew(id: string, quiz: QuizEvaluationSaved) {
  try {
    // Fetch delle risposte e del nome dell'azienda
    const [answersResponse, companyResponse] = await Promise.all([
      fetchAnswers(id),
      fetchCompanyName(quiz.company_id),
    ]);

    if (answersResponse?.status !== 200 || companyResponse?.status !== 200) {
      throw new Error("Failed to fetch data");
    }

    const answersData = await answersResponse.json();
    const company = await companyResponse.json();

    const answers = answersData.reduce(
      (acc: Record<string, number>, curr: any) => {
        acc[curr.question_id] = curr.answer_value;
        return acc;
      },
      {},
    );

    // Crea un nuovo documento PDF
    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 10;
    const contentWidth = pageWidth - 2 * margin;
    const contentHeight = pageHeight - 2 * margin;

    // Funzione per creare e misurare il contenuto HTML
    async function createAndMeasureContent(
      content: string,
    ): Promise<{ height: number; canvas: HTMLCanvasElement }> {
      const iframe = document.createElement("iframe");
      iframe.style.width = `${contentWidth}mm`;
      iframe.style.height = "auto";
      iframe.style.position = "absolute";
      iframe.style.left = "-9999px";
      document.body.appendChild(iframe);

      iframe.contentDocument?.open();
      iframe.contentDocument?.write(`
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; color: rgb(0, 0, 0); margin: 0; padding: 0; width: ${contentWidth}mm; }
              table { border-collapse: collapse; width: 100%; margin-bottom: 10px; }
              th, td { border: 1px solid rgb(0, 0, 0); padding: 10px; text-align: left; }
              th { background-color: rgb(240, 240, 240); }
              h2 { margin-bottom: 10px; }
              h3 { margin-top: 15px; margin-bottom: 5px; }
              p { margin-top: 10px; margin-bottom: 10px; }
            </style>
          </head>
          <body>${content}</body>
        </html>
      `);
      iframe.contentDocument?.close();

      await new Promise((resolve) => {
        iframe.onload = resolve;
      });

      const canvas = await html2canvas(
        iframe.contentDocument?.body as HTMLElement,
        {
          logging: false,
          useCORS: true,
          scale: 2,
          width: contentWidth * 3.779528, // Converti mm a px
        },
      );

      const height =
        (iframe.contentDocument?.body.scrollHeight as number) / 3.779528; // Converti px a mm
      document.body.removeChild(iframe);

      return { height, canvas };
    }

    // Funzione per aggiungere contenuto al PDF
    function addContentToPDF(canvas: HTMLCanvasElement, yPosition: number) {
      const imgData = canvas.toDataURL("image/png");
      pdf.addImage(
        imgData,
        "PNG",
        margin,
        yPosition,
        contentWidth,
        (canvas.height * contentWidth) / canvas.width,
      );
    }

    // Genera il contenuto iniziale
    let content = `
      <h1 style="font-size: 24px; margin-bottom: 10px;">${quiz_inail.title}</h1>
      <p>Data: ${new Date(quiz.date).toLocaleDateString()}</p>
      <p>Azienda: ${company}</p>
      <p>Dipartimento: ${quiz.department_name}</p>
      <p style="margin-bottom: 20px;">${quiz_inail.description}</p>
    `;

    let yPosition = margin;

    // Funzione per aggiungere contenuto e gestire il passaggio alla pagina successiva
    async function addContentWithPageBreak(newContent: string) {
      const { height, canvas } = await createAndMeasureContent(newContent);
      if (yPosition + height > contentHeight) {
        pdf.addPage();
        yPosition = margin;
      }
      addContentToPDF(canvas, yPosition);
      yPosition += height;
    }

    // Aggiungi il contenuto iniziale
    await addContentWithPageBreak(content);

    // Aggiungi le aree, sezioni e domande
    for (const area of quiz_inail.areas) {
      content = `
        <h2 style="font-size: 20px;">${area.area_text}</h2>
        <p>Livello: ${quiz.areaScores.find(
          (level) => level.level_id === area.area_id,
        )?.level_label} - 
           Punteggio: ${quiz.areaScores.find(
             (level) => level.level_id === area.area_id,
           )?.level_score}</p>
        <p>${area.area_description || ""}</p>
      `;

      for (const section of area.sections) {
        content += `
          <h3 style="font-size: 18px;">${section.section_text}</h3>
          <p>${section.section_description || ""}</p>
          <table>
            <tr>
              <th>Domanda</th>
              <th>Risposta</th>
            </tr>
            ${section.questions
              .map(
                (question) => `
              <tr>
                <td>${question.question_text}</td>
                <td>${
                  question.answers.find(
                    (a) => a.answer_value === answers[question.question_id],
                  )?.answer_text || "N/A"
                }</td>
              </tr>
            `,
              )
              .join("")}
          </table>
        `;
      }

      await addContentWithPageBreak(content);
    }

    // Aggiungi la sezione dei consulenti
    content = `
      <h2 style="font-size: 20px;">Consulenti</h2>
      <table>
        <tr>
          <th>Ruolo</th>
          <th>Nome</th>
        </tr>
        ${quiz.evaluationPartecipants
          .map(
            (participant) => `
          <tr>
            <td>${participant.role}</td>
            <td>${participant.name}</td>
          </tr>
        `,
          )
          .join("")}
      </table>
    `;

    await addContentWithPageBreak(content);

    // Salva il PDF
    pdf.save("Valutazione_INAIL.pdf");

    toast.success("PDF generato con successo!");
  } catch (error) {
    console.error("Errore durante la generazione del PDF:", error);
    toast.error("Si è verificato un errore durante la generazione del PDF.");
  }
}
