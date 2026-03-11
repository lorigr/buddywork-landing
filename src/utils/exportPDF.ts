import { fetchAnswers } from "@/fetch/admin/evaluation";
import {
  quiz_inail,
  QuizEvaluationSaved,
  getRGBfromColor,
} from "@/static/evaluation_quiz";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { toast } from "sonner";
import { fetchCompanyName } from "@/fetch/admin/company";

export async function exportPDF(id: string, quiz: QuizEvaluationSaved) {
  try {
    let company = "";
    fetchCompanyName(quiz.company_id).then((res) => {
      if (res?.status === 200) {
        res.json().then((data) => {
          company = data;
        });
      }
    });
    // Fetch delle risposte
    const res = await fetchAnswers(id);
    if (res?.status !== 200) {
      throw new Error("Failed to fetch answers");
    }
    const data = await res.json();
    const answers = data.reduce((acc: Record<string, number>, curr: any) => {
      acc[curr.question_id] = curr.answer_value;
      return acc;
    }, {});

    // Crea un nuovo documento PDF
    const pdf = new jsPDF();
    pdf.setFont("helvetica");

    // Aggiungi il titolo
    pdf.setFontSize(18);
    pdf.text(quiz_inail.title, 14, 15);

    if (quiz.generalLabel && quiz.generalScore !== undefined) {
      pdf.setFontSize(12);
      const text = `${quiz.generalLabel}: ${quiz.generalScore}`;
      const textWidth = pdf.getTextWidth(text);
      const rectWidth = textWidth + 10; // Aggiungi un po' di padding
      const pageWidth = pdf.internal.pageSize.width;
      const margin = 14; // Margine destro della pagina
      const rectX = pageWidth - rectWidth - margin;

      // Disegna il rettangolo
      pdf.setFillColor(getRGBfromColor(quiz.generalColor || "#808080")); // Usa un colore grigio se generalColor non è definito
      pdf.rect(rectX, 10, rectWidth, 10, "F");

      // Scrivi il testo
      pdf.text(text, rectX + 5, 17); // Posiziona il testo all'interno del rettangolo
    }

    // Imposta il font size per le informazioni seguenti
    pdf.setFontSize(12);

    // Aggiungi la data
    let yPosition = 25;
    pdf.text(
      `Data: ${new Date(quiz.date).toLocaleDateString()}`,
      14,
      yPosition,
    );
    yPosition += 7; // Aumenta la posizione Y per la prossima riga

    // Aggiungi il nome dell'azienda
    pdf.text(`Azienda: ${company}`, 14, yPosition);
    yPosition += 7;

    // Aggiungi il dipartimento
    pdf.text(`Dipartimento: ${quiz.department_name}`, 14, yPosition);
    yPosition += 7;

    // Aggiungi una linea separatrice
    pdf.setDrawColor(200, 200, 200);
    pdf.line(14, yPosition, 196, yPosition);
    yPosition += 7;

    // Aggiungi la descrizione
    pdf.text(quiz_inail.description, 14, yPosition, { maxWidth: 180 });
    yPosition += pdf.splitTextToSize(quiz_inail.description, 180).length * 5; // Aumenta yPosition in base al numero di righe della descrizione

    // Aggiungi un'altra linea separatrice dopo la descrizione
    pdf.setDrawColor(200, 200, 200);
    pdf.line(14, yPosition, 196, yPosition);
    yPosition += 10; // Lascia un po' più di spazio dopo la descrizione

    //let yPosition = 60;

    // Itera attraverso le aree e le sezioni
    quiz_inail.areas.forEach((area) => {
      pdf.setFontSize(16);
      pdf.text(area.area_text, 14, yPosition);
      const level = quiz.areaScores.find(
        (level) => level.level_id === area.area_id,
      );
      if (level) {
        pdf.setFontSize(12);
        const text = `${level.level_label}: ${level.level_score}`;
        const textWidth = pdf.getTextWidth(text);
        const rectWidth = textWidth + 10; // Aggiungi un po' di padding
        const pageWidth = pdf.internal.pageSize.width;
        const margin = 14; // Margine sinistro della pagina
        const rectX = pageWidth - rectWidth - margin; // Posiziona il rettangolo considerando il margine

        // Disegna il rettangolo
        pdf.setFillColor(getRGBfromColor(level.level_color));
        pdf.rect(rectX, yPosition - 5, rectWidth, 10, "F");
        pdf.text(text, rectX + 5, yPosition + 2.5); // Posiziona il testo all'interno del rettangolo
      }
      yPosition += 10;

      if (area.area_description) {
        pdf.setFontSize(10);
        pdf.text(area.area_description, 14, yPosition, { maxWidth: 180 });
        yPosition += 15;
      }

      area.sections.forEach((section) => {
        pdf.setFontSize(14);
        pdf.text(section.section_text, 14, yPosition);
        const level = quiz.sectionScores.find(
          (level) => level.level_id === section.section_id,
        );
        if (level) {
          pdf.setFontSize(12);
          const text = `${level.level_label}: ${level.level_score}`;
          const textWidth = pdf.getTextWidth(text);
          const rectWidth = textWidth + 10; // Aggiungi un po' di padding
          const pageWidth = pdf.internal.pageSize.width;
          const margin = 14; // Margine sinistro della pagina
          const rectX = pageWidth - rectWidth - margin; // Posiziona il rettangolo considerando il margine

          // Disegna il rettangolo
          pdf.setFillColor(getRGBfromColor(level.level_color));
          pdf.rect(rectX, yPosition - 5, rectWidth, 10, "F");
          pdf.text(text, rectX + 5, yPosition + 2.5); // Posiziona il testo all'interno del rettangolo
        }
        yPosition += 10;

        if (section.section_description) {
          pdf.setFontSize(10);
          pdf.text(section.section_description, 14, yPosition, {
            maxWidth: 180,
          });
          yPosition += 15;
        }

        // Crea una tabella per le domande e risposte
        const tableData: string[][] = section.questions.map((question) => {
          const answer = question.answers.find(
            (a) => a.answer_value === answers[question.question_id],
          );
          return [
            question.question_text || "N/A",
            answer?.answer_text || "N/A",
            answer?.scale_text || "N/A",
          ];
        });

        autoTable(pdf, {
          styles: { fillColor: [245, 245, 245] },
          alternateRowStyles: { fillColor: [255, 255, 255] },
          startY: yPosition,
          head: [["Domanda", "Risposta", "Valore"]],
          body: tableData,
          theme: "striped",
          headStyles: { fillColor: [128, 128, 128] }, // gray color
          margin: { top: 10 },
        });

        yPosition = (pdf as any).lastAutoTable.finalY + 10;

        // Aggiungi una nuova pagina se necessario
        if (yPosition > 270) {
          pdf.addPage();
          yPosition = 20;
        }
      });
    });

    pdf.setFontSize(16);
    pdf.text("Consulenti", 14, yPosition);

    yPosition += 10; // Adjust yPosition for the table

    // Prepare table data for "Consulenti"
    const consultantTableData = quiz.evaluationPartecipants.map(
      (participant) => [participant.role, participant.name, ""],
    );

    pdf.setFontSize(12);
    // Add the table to the PDF
    autoTable(pdf, {
      styles: { fillColor: [245, 245, 245] },
      alternateRowStyles: { fillColor: [255, 255, 255] },
      startY: yPosition,
      head: [["Ruolo", "Nome", "Firma"]],
      body: consultantTableData,
      theme: "striped",
      headStyles: { fillColor: [128, 128, 128] },
      margin: { top: 10 },
    });

    yPosition = (pdf as any).lastAutoTable.finalY + 10;

    // Aggiungi una nuova pagina se necessario
    if (yPosition > 270) {
      pdf.addPage();
      yPosition = 20;
    }

    const pageCount = pdf.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      pdf.setPage(i);
      pdf.setFontSize(10);
      pdf.text(
        `Pagina ${i} di ${pageCount}`,
        pdf.internal.pageSize.width / 2,
        287,
        { align: "center" },
      );
    }

    // Salva il PDF
    pdf.save(`Valutazione_INAIL.pdf`);

    toast.success("PDF generato con successo!");
  } catch (error) {
    console.error("Errore durante la generazione del PDF:", error);
    toast.error("Si è verificato un errore durante la generazione del PDF.");
  }
}
