
import EditableSection from "./EditableSection";

function Certifications({ data, onSave, language }) {
  const fields = [
    {
      name: "name",
      label: language === "es" ? "Nombre del curso o certificado" : "Course or certificate name",
    },
    {
      name: "institution",
      label: language === "es" ? "Institución" : "Institution",
    },
    {
      name: "date",
      label: language === "es" ? "Fecha" : "Date",
      type: "month",
    },
  ];

  return (
    <EditableSection
      title={language === "es" ? "Cursos y certificaciones" : "Courses and certifications"}
      fields={fields}
      data={data}
      onSave={onSave}
      language={language}
      repeatable
    />
  );
}

export default Certifications;
