
import EditableSection from "./EditableSection";

function Experience({ data, onSave, language }) {
  const fields = [
    {
      name: "company",
      label: language === "es" ? "Empresa" : "Company",
      required: true,
    },
    {
      name: "position",
      label: language === "es" ? "Puesto" : "Position",
      required: true,
    },
    {
      name: "responsibilities",
      label: language === "es" ? "Responsabilidades y logros" : "Responsibilities and achievements",
      type: "textarea",
    },
    {
      name: "startDate",
      label: language === "es" ? "Fecha de inicio" : "Start date",
      type: "month",
    },
    {
      name: "endDate",
      label: language === "es" ? "Fecha de finalización" : "End date",
      type: "month",
    },
  ];

  return (
    <EditableSection
      title={language === "es" ? "Experiencia laboral" : "Work experience"}
      fields={fields}
      data={data}
      onSave={onSave}
      language={language}
      repeatable
    />
  );
}

export default Experience;
