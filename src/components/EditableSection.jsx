
import { useState } from "react";

function EditableSection({
  title,
  fields,
  data,
  onSave,
  language = "es",
  repeatable = false,
}) {
  const [isEditing, setIsEditing] = useState(true);
  const [formData, setFormData] = useState(data);

  const text = language === "es"
    ? { edit: "Editar", save: "Guardar", add: "Agregar otro", remove: "Eliminar" }
    : { edit: "Edit", save: "Save", add: "Add another", remove: "Remove" };

  function updateField(name, value, index = null) {
    if (repeatable) {
      const updated = [...formData];
      updated[index] = { ...updated[index], [name]: value };
      setFormData(updated);
    } else {
      setFormData({ ...formData, [name]: value });
    }
  }

  function handleChange(event, name, index = null) {
    const { value, files, type } = event.target;

    if (type === "file" && files[0]) {
      const reader = new FileReader();
      reader.onload = () => updateField(name, reader.result, index);
      reader.readAsDataURL(files[0]);
      return;
    }

    updateField(name, value, index);
  }

  function addItem() {
    const emptyItem = {};
    fields.forEach((field) => {
      emptyItem[field.name] = "";
    });
    setFormData([...formData, emptyItem]);
  }

  function removeItem(index) {
    setFormData(formData.filter((_, i) => i !== index));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSave(formData);
    setIsEditing(false);
  }

  function renderFields(item, index = null) {
    return fields.map((field) => (
      <label key={field.name}>
        {field.label}

        {field.type === "textarea" ? (
          <textarea
            value={item[field.name] || ""}
            onChange={(event) =>
              handleChange(event, field.name, index)
            }
            placeholder={field.placeholder || ""}
            required={field.required}
          />
        ) : field.type === "file" ? (
          <input
            type="file"
            accept="image/*"
            onChange={(event) =>
              handleChange(event, field.name, index)
            }
          />
        ) : (
          <input
            type={field.type || "text"}
            value={item[field.name] || ""}
            onChange={(event) =>
              handleChange(event, field.name, index)
            }
            placeholder={field.placeholder || ""}
            required={field.required}
          />
        )}
      </label>
    ));
  }

  return (
    <section className="editor-section">
      <h2>{title}</h2>

      {isEditing ? (
        <form onSubmit={handleSubmit}>
          {repeatable ? (
            <>
              {formData.map((item, index) => (
                <div className="repeat-item" key={index}>
                  {renderFields(item, index)}
                  {formData.length > 1 && (
                    <button
                      type="button"
                      className="secondary-button"
                      onClick={() => removeItem(index)}
                    >
                      {text.remove}
                    </button>
                  )}
                </div>
              ))}

              <button
                type="button"
                className="secondary-button"
                onClick={addItem}
              >
                + {text.add}
              </button>
            </>
          ) : (
            renderFields(formData)
          )}

          <button type="submit">{text.save}</button>
        </form>
      ) : (
        <div className="saved-section">
          {repeatable ? (
            formData.map((item, index) => (
              <div key={index} className="saved-item">
                {fields.map((field) => (
                  <p key={field.name}>
                    <strong>{field.label}:</strong>{" "}
                    {item[field.name] || "—"}
                  </p>
                ))}
              </div>
            ))
          ) : (
            fields.map((field) => (
              <p key={field.name}>
                <strong>{field.label}:</strong>{" "}
                {field.type === "file"
                  ? itemValue(formData[field.name])
                  : formData[field.name] || "—"}
              </p>
            ))
          )}

          <button onClick={() => {
            setFormData(data);
            setIsEditing(true);
          }}>
            {text.edit}
          </button>
        </div>
      )}
    </section>
  );
}

function itemValue(value) {
  return value ? "Fotografía agregada" : "Sin fotografía";
}

export default EditableSection;
