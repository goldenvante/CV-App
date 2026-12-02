
import { useRef, useState } from "react";

import PersonalInfo from "./components/PersonalInfo";
import ProfessionalSummary from "./components/ProfessionalSummary";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Languages from "./components/Languages";
import Certifications from "./components/Certifications";
import Projects from "./components/Projects";
import Volunteering from "./components/Volunteering";
import CVPreview from "./components/CVPreview";
import DownloadPDF from "./components/DownloadPDF";

import "./styles/App.css";


function App() {
  const [language, setLanguage] = useState("es");
  const [fontSize, setFontSize] = useState("12");
  const [accentColor, setAccentColor] = useState("#2563eb");

  const [personal, setPersonal] = useState({
    name: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    portfolio: "",
    photo: "",
  });

  const [summary, setSummary] = useState({ summary: "" });

  const [experience, setExperience] = useState([
    {
      company: "",
      position: "",
      responsibilities: "",
      startDate: "",
      endDate: "",
    },
  ]);

  const [education, setEducation] = useState([
    {
      school: "",
      degree: "",
      startDate: "",
      endDate: "",
      details: "",
    },
  ]);

  const [skills, setSkills] = useState({ skills: "" });

  const [languages, setLanguages] = useState([
    { name: "", level: "" },
  ]);

  const [certifications, setCertifications] = useState([
    { name: "", institution: "", date: "" },
  ]);

  const [projects, setProjects] = useState([
    { name: "", description: "", link: "" },
  ]);

  const [volunteering, setVolunteering] = useState([
    { organization: "", role: "", description: "" },
  ]);

  const previewRef = useRef(null);

  const cv = {
    personal,
    summary,
    experience,
    education,
    skills,
    languages,
    certifications,
    projects,
    volunteering,
  };

  return (
    <main className="app-container">
      <header className="app-header">
        <div>
          <h1>CV Builder</h1>
          <p>
            {language === "es"
              ? "Crea tu currículum profesional"
              : "Create your professional resume"}
          </p>
        </div>

        <div className="language-selector">
          <button
            className={language === "es" ? "active" : ""}
            onClick={() => setLanguage("es")}
          >
            Español
          </button>

          <button
            className={language === "en" ? "active" : ""}
            onClick={() => setLanguage("en")}
          >
            English
          </button>
        </div>
      </header>

      <div className="app-layout">
        <div className="editor-column">
          <h2>
            {language === "es" ? "Tus datos" : "Your information"}
          </h2>

          <PersonalInfo
            data={personal}
            onSave={setPersonal}
            language={language}
          />

          <ProfessionalSummary
            data={summary}
            onSave={setSummary}
            language={language}
          />

          <Experience
            data={experience}
            onSave={setExperience}
            language={language}
          />

          <Education
            data={education}
            onSave={setEducation}
            language={language}
          />

          <Skills
            data={skills}
            onSave={setSkills}
            language={language}
          />

          <Languages
            data={languages}
            onSave={setLanguages}
            language={language}
          />

          <Certifications
            data={certifications}
            onSave={setCertifications}
            language={language}
          />

          <Projects
            data={projects}
            onSave={setProjects}
            language={language}
          />

          <Volunteering
            data={volunteering}
            onSave={setVolunteering}
            language={language}
          />
        </div>

        <div className="preview-column">
          <div className="preview-heading">
            <h2>
              {language === "es" ? "Vista previa" : "Preview"}
            </h2>
            <DownloadPDF previewRef={previewRef} language={language} />
          </div>

          <div className="customization-panel">
            <h3>
              {language === "es"
                ? "Personaliza tu currículum"
                : "Customize your resume"}
            </h3>

            <div className="custom-control">
              <label htmlFor="fontSize">
                {language === "es" ? "Tamaño de letra" : "Font size"}:
                <strong>{fontSize}px</strong>
              </label>
              <input
                id="fontSize"
                type="range"
                min="10"
                max="18"
                step="1"
                value={fontSize}
                onChange={(event) =>
                  setFontSize(Number(event.target.value))
                }
              />
            </div>

            <div className="custom-control">
              <label htmlFor="accentColor">
                {language === "es"
                  ? "Color de acentuación"
                  : "Accent color"}
              </label>
              <input
                id="accentColor"
                type="color"
                value={accentColor}
                onChange={(event) => setAccentColor(event.target.value)}
              />
            </div>
          </div>

          <CVPreview
            cv={cv}
            language={language}
            previewRef={previewRef}
            fontSize={fontSize}
            accentColor={accentColor}
          />
        </div>
      </div>
    </main>
  );
}

export default App;
