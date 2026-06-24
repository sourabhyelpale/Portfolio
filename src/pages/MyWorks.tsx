import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { config } from "../config";
import "./MyWorks.css";

const MyWorks = () => {
  return (
    <main className="works-page">
      <header className="works-header">
        <Link to="/" className="works-back">
          <FiArrowLeft /> Back home
        </Link>
        <p className="works-eyebrow">Project archive</p>
        <h1>All Works</h1>
        <p>
          A focused collection of full-stack, ERP, machine learning, and academic
          builds from {config.developer.fullName}.
        </p>
      </header>

      <section className="works-grid" aria-label="All projects">
        {config.projects.map((project, index) => (
          <article className="works-card" key={project.id}>
            <div className="works-image">
              <img src={project.image} alt={project.title} />
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="works-content">
              <p>{project.category}</p>
              <h2>{project.title}</h2>
              <span>{project.description}</span>
              <div>{project.technologies}</div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
};

export default MyWorks;
