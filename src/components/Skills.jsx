
import EditableSection from "./EditableSection";

function Skills({ data, onSave, language }) {
  const fields = [
    {
      name: "skills",
      label: language === "es" ? "Habilidades (separa cada una con una coma)" : "Skills (separate each with a comma)",
      type: "textarea",
      placeholder: language === "es"
        ? "Comunicación, liderazgo, Excel, React..."
        : "Communication, leadership, Excel, React...",
    },
  ];

  return (
    <EditableSection
      title={language === "es" ? "Habilidades" : "Skills"}
      fields={fields}
      data={data}
      onSave={onSave}
      language={language}
    />
  );
}

export default Skills;
