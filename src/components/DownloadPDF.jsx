
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

function DownloadPDF({ previewRef, language }) {
  async function handleDownload() {
    const element = previewRef.current;

    if (!element) return;

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      const pdf = new jsPDF("p", "mm", "a4");

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const imageHeight = (canvas.height * pageWidth) / canvas.width;
      const image = canvas.toDataURL("image/png");

      const totalPages = Math.ceil(imageHeight / pageHeight);

      for (let page = 0; page < totalPages; page++) {
        if (page > 0) {
          pdf.addPage();
        }

        pdf.addImage(
          image,
          "PNG",
          0,
          -page * pageHeight,
          pageWidth,
          imageHeight
        );
      }

      pdf.save("my-curriculum.pdf");
    } catch (error) {
      console.error("PDF generation failed:", error);
      alert(
        language === "es"
          ? "No se pudo generar el PDF. Inténtalo de nuevo."
          : "Could not generate the PDF. Please try again."
      );
    }
  }

  return (
    <button className="download-button" onClick={handleDownload}>
      {language === "es" ? "Descargar CV en PDF" : "Download CV as PDF"}
    </button>
  );
}

export default DownloadPDF;
