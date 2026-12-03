import { Link } from "react-router";
import {
  FaReact, FaJsSquare, FaGitAlt, FaNodeJs, FaDocker, FaDatabase, FaRobot, FaAws, FaTerminal, FaBrain,
  FaHtml5, FaCss3Alt, FaMobileAlt, FaUsers, FaComments,
} from "react-icons/fa";
import {
  SiTypescript, SiRedux, SiFirebase, SiSass, SiVite, SiMongodb, SiPostgresql, SiExpress, SiRedis, SiOpenai, SiCloudflare,
  SiSocketdotio, SiJest, SiTailwindcss, SiPython, SiFastapi, SiScikitlearn, SiPandas, SiNumpy, SiDuckdb,
  SiReactrouter, SiJsonwebtokens,
} from "react-icons/si";
import { BsStars } from "react-icons/bs";
import { FEATURED_PROJECTS } from "../../data/projects";
import "./Home.scss";

// Names and order — as in the CV (Tech Stack): AI / ML, Backend, Frontend, DevOps & Tools, AI Tools.
const SKILLS = [
  // AI / Machine Learning (Jarvis)
  { icon: <SiPython />, name: "Python" },
  { icon: <SiFastapi />, name: "FastAPI" },
  { icon: <FaBrain />, name: "LightGBM" },
  { icon: <SiScikitlearn />, name: "scikit-learn" },
  { icon: <SiPandas />, name: "pandas" },
  { icon: <SiNumpy />, name: "NumPy" },
  { icon: <SiDuckdb />, name: "DuckDB" },
  // Backend (highlighted)
  { icon: <FaNodeJs />, name: "Node.js", highlight: true },
  { icon: <SiExpress />, name: "Express", highlight: true },
  { icon: <SiPostgresql />, name: "PostgreSQL", highlight: true },
  { icon: <SiMongodb />, name: "MongoDB", highlight: true },
  { icon: <SiRedis />, name: "Redis", highlight: true },
  { icon: <FaDatabase />, name: "REST API" },
  { icon: <SiJsonwebtokens />, name: "JWT Auth" },
  { icon: <SiSocketdotio />, name: "Socket.io" },
  { icon: <SiJest />, name: "Jest" },
  // Frontend
  { icon: <FaReact />, name: "React 19" },
  { icon: <SiTypescript />, name: "TypeScript" },
  { icon: <FaJsSquare />, name: "JavaScript (ES6+)" },
  { icon: <SiRedux />, name: "Redux Toolkit" },
  { icon: <SiReactrouter />, name: "React Router" },
  { icon: <FaHtml5 />, name: "HTML5" },
  { icon: <FaCss3Alt />, name: "CSS3" },
  { icon: <SiSass />, name: "SCSS" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <FaMobileAlt />, name: "Responsive Design" },
  // DevOps & Tools
  { icon: <FaDocker />, name: "Docker" },
  { icon: <FaAws />, name: "AWS" },
  { icon: <SiCloudflare />, name: "Cloudflare" },
  { icon: <FaTerminal />, name: "SSH" },
  { icon: <FaGitAlt />, name: "Git / GitHub" },
  { icon: <SiFirebase />, name: "Firebase" },
  { icon: <SiVite />, name: "Vite" },
  { icon: <FaUsers />, name: "Agile" },
  // AI Tools
  { icon: <BsStars />, name: "Claude" },
  { icon: <SiOpenai />, name: "Codex" },
  { icon: <FaRobot />, name: "Cursor" },
  { icon: <FaComments />, name: "ChatGPT" },
];


function Home() {
  return (
    <div className="Home">
      <section className="Hero">
        <div className="Hero_content">
          <p className="Hero_greeting">Hi, I'm</p>
          <h1 className="Hero_name">Ashot Grigoryan</h1>
          <h2 className="Hero_title">Full Stack Developer | Python / ML</h2>
          <p className="Hero_tagline">
            3+ years of experience building modern web applications end-to-end.
            From React frontends to Node.js APIs and database design — I deliver
            full-stack solutions with clean, production-ready code. Now working on
            machine learning and neural networks in Python (Jarvis).
          </p>
          <div className="Hero_actions">
            <Link to="/projects" className="Hero_btn Hero_btn--primary">
              View Projects
            </Link>
            <Link to="/contact" className="Hero_btn Hero_btn--secondary">
              Contact Me
            </Link>
            <a href="/cv-ashot-grigoryan-en.pdf" download="Ashot-Grigoryan-CV.pdf" className="Hero_btn Hero_btn--secondary">
              Download CV
            </a>
            <a
              href="/cv-ashot-grigoryan.pdf"
              download="Ashot-Grigoryan-CV-HY.pdf"
              className="Hero_cvAlt"
              title="CV in Armenian (PDF)"
              aria-label="Download CV in Armenian"
            >
              HY
            </a>
          </div>
        </div>

        <div className="Hero_visual">
          <div className="Hero_codeBlock">
            <span className="Hero_codeLine"><span className="c-keyword">const</span> <span className="c-var">developer</span> = {"{"}</span>
            <span className="Hero_codeLine Hero_codeLine--indent"><span className="c-key">name</span>: <span className="c-string">'Ashot Grigoryan'</span>,</span>
            <span className="Hero_codeLine Hero_codeLine--indent"><span className="c-key">role</span>: <span className="c-string">'Full Stack Developer'</span>,</span>
            <span className="Hero_codeLine Hero_codeLine--indent"><span className="c-key">experience</span>: <span className="c-string">'3+ years'</span>,</span>
            <span className="Hero_codeLine Hero_codeLine--indent"><span className="c-key">frontend</span>: [<span className="c-string">'React'</span>, <span className="c-string">'TypeScript'</span>, <span className="c-string">'Redux'</span>],</span>
            <span className="Hero_codeLine Hero_codeLine--indent"><span className="c-key">backend</span>: [<span className="c-string">'Node.js'</span>, <span className="c-string">'Express'</span>, <span className="c-string">'MongoDB'</span>],</span>
            <span className="Hero_codeLine Hero_codeLine--indent"><span className="c-key">ml</span>: [<span className="c-string">'Python'</span>, <span className="c-string">'LightGBM'</span>, <span className="c-string">'scikit-learn'</span>],</span>
            <span className="Hero_codeLine">{"}"}</span>
          </div>
        </div>
      </section>

      <section className="Skills">
        <h2 className="Section_title">Tech Stack</h2>
        <div className="Skills_grid">
          {SKILLS.map((skill) => (
            <div key={skill.name} className={`Skills_item ${skill.highlight ? "Skills_item--highlight" : ""}`}>
              <span className="Skills_icon">{skill.icon}</span>
              <span className="Skills_name">{skill.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="Featured">
        <h2 className="Section_title">Featured Projects</h2>
        <div className="Featured_grid">
          {FEATURED_PROJECTS.map((project, i) => (
            <a
              key={project.title}
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className={i === 0 ? "ProjectCard ProjectCard--wide" : "ProjectCard"}
            >
              <h3 className="ProjectCard_title">{project.title}</h3>
              <p className="ProjectCard_desc">{project.description}</p>
              <div className="ProjectCard_tech">
                {project.tech.map((t) => (
                  <span key={t} className="Tag">{t}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
        <div className="Featured_cta">
          <Link to="/projects" className="Hero_btn Hero_btn--secondary">
            View All Projects
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
