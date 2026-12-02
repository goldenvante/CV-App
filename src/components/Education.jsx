
import EditableSection from "./EditableSection";

function Education({ data, onSave, language }) {
  const fields = [
    {
      name: "school",
      label: language === "es" ? "Institución educativa" : "School or institution",
      required: true,
    },
    {
      name: "degree",
      label: language === "es" ? "Carrera o título" : "Degree or title",
      required: true,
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
    {
      name: "details",
      label: language === "es" ? "Detalles adicionales" : "Additional details",
      type: "textarea",
    },
  ];

  return (
    <EditableSection
      title={language === "es" ? "Educación" : "Education"}
      fields={fields}
      data={data}
      onSave={onSave}
      language={language}
      repeatable
    />
  );
}

export default Education;
