
import EditableSection from "./EditableSection";

function Languages({ data, onSave, language }) {
  const fields = [
    {
      name: "name",
      label: language === "es" ? "Idioma" : "Language",
      required: true,
    },
    {
      name: "level",
      label: language === "es" ? "Nivel" : "Proficiency level",
      placeholder: language === "es"
        ? "Nativo, básico, intermedio, avanzado..."
        : "Native, beginner, intermediate, advanced...",
    },
  ];

  return (
    <EditableSection
      title={language === "es" ? "Idiomas" : "Languages"}
      fields={fields}
      data={data}
      onSave={onSave}
      language={language}
      repeatable
    />
  );
}

export default Languages;
