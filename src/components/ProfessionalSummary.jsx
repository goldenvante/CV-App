
import EditableSection from "./EditableSection";

function ProfessionalSummary({ data, onSave, language }) {
  const fields = [
    {
      name: "summary",
      label: language === "es" ? "Perfil profesional" : "Professional summary",
      type: "textarea",
      placeholder: language === "es"
        ? "Describe brevemente tu experiencia y fortalezas..."
        : "Briefly describe your experience and strengths...",
      required: true,
    },
  ];

  return (
    <EditableSection
      title={language === "es" ? "Perfil profesional" : "Professional summary"}
      fields={fields}
      data={data}
      onSave={onSave}
      language={language}
    />
  );
}

export default ProfessionalSummary;
