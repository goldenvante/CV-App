
import EditableSection from "./EditableSection";

function Projects({ data, onSave, language }) {
  const fields = [
    {
      name: "name",
      label: language === "es" ? "Nombre del proyecto" : "Project name",
    },
    {
      name: "description",
      label: language === "es" ? "Descripción" : "Description",
      type: "textarea",
    },
    {
      name: "link",
      label: language === "es" ? "Enlace del proyecto" : "Project link",
      type: "url",
    },
  ];

  return (
    <EditableSection
      title={language === "es" ? "Proyectos" : "Projects"}
      fields={fields}
      data={data}
      onSave={onSave}
      language={language}
      repeatable
    />
  );
}

export default Projects;
