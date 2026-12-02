
import EditableSection from "./EditableSection";

function Volunteering({ data, onSave, language }) {
  const fields = [
    {
      name: "organization",
      label: language === "es" ? "Organización" : "Organization",
    },
    {
      name: "role",
      label: language === "es" ? "Puesto o actividad" : "Role or activity",
    },
    {
      name: "description",
      label: language === "es" ? "Descripción" : "Description",
      type: "textarea",
    },
  ];

  return (
    <EditableSection
      title={language === "es" ? "Voluntariado" : "Volunteer Experience"}
      fields={fields}
      data={data}
      onSave={onSave}
      language={language}
      repeatable
    />
  );
}

export default Volunteering;
