
function CVPreview({
  cv,
  language,
  previewRef,
  fontSize,
  accentColor,
})  {
  const es = language === "es";

  const labels = {
    summary: es ? "Perfil profesional" : "Professional Summary",
    experience: es ? "Experiencia laboral" : "Work Experience",
    education: es ? "Educación" : "Education",
    skills: es ? "Habilidades" : "Skills",
    languages: es ? "Idiomas" : "Languages",
    certifications: es ? "Cursos y certificaciones" : "Certifications",
    projects: es ? "Proyectos" : "Projects",
    volunteering: es ? "Voluntariado" : "Volunteer Experience",
  };

  const hasItems = (items) => items.some((item) =>
    Object.values(item).some((value) => value)
  );

  return (
    <div
  className="cv-paper"
  ref={previewRef}
  style={{
    "--accent-color": accentColor,
    "--cv-font-size": `${fontSize}px`,
  }}>
      <header className="cv-header">
        {cv.personal.photo && (
          <img
            className="cv-photo"
            src={cv.personal.photo}
            alt={es ? "Fotografía personal" : "Profile"}
          />
        )}

        <div>
          <h1>{cv.personal.name || (es ? "Tu nombre" : "Your name")}</h1>
          <h3>{cv.personal.jobTitle}</h3>

          <p>
            {[cv.personal.location, cv.personal.email, cv.personal.phone]
              .filter(Boolean)
              .join(" | ")}
          </p>

          <p>
            {[cv.personal.linkedin, cv.personal.portfolio]
              .filter(Boolean)
              .join(" | ")}
          </p>
        </div>
      </header>

      {cv.summary.summary && (
        <section className="cv-section">
          <h2>{labels.summary}</h2>
          <p>{cv.summary.summary}</p>
        </section>
      )}

      {hasItems(cv.experience) && (
        <section className="cv-section">
          <h2>{labels.experience}</h2>
          {cv.experience.map((item, index) => (
            <article key={index}>
              <h3>{item.position}</h3>
              <p><strong>{item.company}</strong></p>
              <p>{item.startDate} – {item.endDate || (es ? "Actualidad" : "Present")}</p>
              <p className="preserve-lines">{item.responsibilities}</p>
            </article>
          ))}
        </section>
      )}

      {hasItems(cv.education) && (
        <section className="cv-section">
          <h2>{labels.education}</h2>
          {cv.education.map((item, index) => (
            <article key={index}>
              <h3>{item.degree}</h3>
              <p><strong>{item.school}</strong></p>
              <p>{item.startDate} – {item.endDate}</p>
              <p>{item.details}</p>
            </article>
          ))}
        </section>
      )}

      {cv.skills.skills && (
        <section className="cv-section">
          <h2>{labels.skills}</h2>
          <p>{cv.skills.skills}</p>
        </section>
      )}

      {hasItems(cv.languages) && (
        <section className="cv-section">
          <h2>{labels.languages}</h2>
          {cv.languages.map((item, index) => (
            <p key={index}>
              <strong>{item.name}</strong> — {item.level}
            </p>
          ))}
        </section>
      )}

      {hasItems(cv.certifications) && (
        <section className="cv-section">
          <h2>{labels.certifications}</h2>
          {cv.certifications.map((item, index) => (
            <article key={index}>
              <strong>{item.name}</strong>
              <p>{item.institution} {item.date && `— ${item.date}`}</p>
            </article>
          ))}
        </section>
      )}

      {hasItems(cv.projects) && (
        <section className="cv-section">
          <h2>{labels.projects}</h2>
          {cv.projects.map((item, index) => (
            <article key={index}>
              <strong>{item.name}</strong>
              <p>{item.description}</p>
              {item.link && <p>{item.link}</p>}
            </article>
          ))}
        </section>
      )}

      {hasItems(cv.volunteering) && (
        <section className="cv-section">
          <h2>{labels.volunteering}</h2>
          {cv.volunteering.map((item, index) => (
            <article key={index}>
              <strong>{item.role}</strong>
              <p>{item.organization}</p>
              <p>{item.description}</p>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}

export default CVPreview;
