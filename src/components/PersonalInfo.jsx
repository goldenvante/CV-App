
import EditableSection from "./EditableSection";

function PersonalInfo({ data, onSave, language }) {
  const fields = [
    {
      name: "name",
      label: language === "es" ? "Nombre completo" : "Full name",
      required: true,
    },
    {
      name: "jobTitle",
      label: language === "es" ? "Profesión o puesto" : "Professional title",
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      required: true,
    },
    {
      name: "phone",
      label: language === "es" ? "Teléfono" : "Phone",
    },
    {
      name: "location",
      label: language === "es" ? "Ciudad y país" : "City and country",
    },
    {
      name: "linkedin",
      label: "LinkedIn",
    },
    {
      name: "portfolio",
      label: language === "es" ? "Portafolio o sitio web" : "Portfolio or website",
    },
    {
      name: "photo",
      label: language === "es" ? "Fotografía (opcional)" : "Photo (optional)",
      type: "file",
    },
  ];

  return (
    <EditableSection
      title={language === "es" ? "Información personal" : "Personal information"}
      fields={fields}
      data={data}
      onSave={onSave}
      language={language}
    />
  );
}

export default PersonalInfo;
