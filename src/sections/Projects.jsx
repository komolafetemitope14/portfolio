import { motion } from "motion/react";

const projects = [

  {
    title: "Agentic AI Business Intelligence",
    subtitle: "Secure AI-Powered Business Analytics and Agentic Workflows",
    category: "AGENTIC AI · RAG · FULL STACK · AI ENGINEERING",
    description:
      "An end-to-end business intelligence platform that transforms business datasets into actionable insights through interactive dashboards, natural-language SQL generation, knowledge-grounded AI analysis and autonomous analytical workflows.",
    highlights: [
      "2,567 passing automated tests",
      "Validated Text-to-SQL generation with DuckDB and SQLGlot",
      "Retrieval-Augmented Generation with source citations",
      "LangGraph and MCP analytical agent execution",
      "Evidence-linked management reports",
      "Auth0 authentication and dataset isolation",
      "Docker deployment and automated CI/CD",
      "AI evaluation and LangSmith observability",
    ],
    technologies: [
      "Python",
      "TypeScript",
      "FastAPI",
      "Next.js",
      "Gemini",
      "DuckDB",
      "SQLGlot",
      "RAG",
      "Sentence Transformers",
      "LlamaIndex",
      "Qdrant",
      "LangGraph",
      "MCP",
      "LangSmith",
      "Auth0",
      "Docker",
      "GitHub Actions",
    ],
    image: "projects/agentic-bi/dashboard.png",
    imageAlt: "Agentic AI Business Intelligence dashboard",
    note:
      "Validated in an authenticated local Docker environment using synthetic business data. Architecture, implementation details and evaluation results are documented in the GitHub repository.",
    github:
      "https://github.com/komolafetemitope14/Agentic-ai-business-intelligence",
  },

  {
    title: "ConnectBridge",
    subtitle:
      "Secure Enterprise Middleware and API Integration Platform",
    category:
      "ENTERPRISE MIDDLEWARE · DEVOPS · DEVSECOPS · PLATFORM ENGINEERING",
    description:
      "Cloud-native enterprise middleware and API integration platform designed to securely connect distributed applications through Java microservices, centralized authentication, API management and asynchronous messaging. The project integrates Kubernetes orchestration, infrastructure automation, continuous integration, security assessment and centralized observability within a local engineering environment.",
    highlights: [
      "94 passing Java regression tests",
      "129 passing Python verification tests",
      "7 validated Helm deployment profiles",
      "104 validated Kubernetes resources",
      "Automated infrastructure and security verification",
      "Centralized monitoring and logging",
    ],
    technologies: [
      "Java 21",
      "Spring Boot",
      "Apache Camel",
      "RabbitMQ",
      "Keycloak",
      "Kong",
      "PostgreSQL",
      "Docker",
      "Docker Compose",
      "Kubernetes",
      "kind",
      "Terraform",
      "Ansible",
      "Helm",
      "Trivy",
      "Prometheus",
      "Grafana Loki",
      "Grafana Alloy",
      "Grafana",
      "GitHub Actions",
      "Python",
      "Bash",
      "Linux",
    ],
    image:
      "projects/connectbridge/connectbridge-architecture.png",
    note:
      "Technical documentation, security remediation and further release verification procedures are available in the GitHub repository.",
    github:
      "https://github.com/komolafetemitope14/connectbridge",
  },
  {
    title: "AI Cluster Reliability Lab",
    category:
      "AI INFRASTRUCTURE · SRE · HPC · OBSERVABILITY",
    description:
      "Hands-on AI infrastructure reliability engineering lab covering Kubernetes cluster troubleshooting, Slurm/HPC workload scheduling, Prometheus and Grafana monitoring, Python and Bash diagnostic automation, and simulated incident response across 15 technical labs.",
    technologies: [
      "Kubernetes",
      "Slurm",
      "Prometheus",
      "Grafana",
      "Python",
      "Bash",
      "Linux",
    ],
    image:
      "projects/ai-cluster-reliability-lab/infrastructure-architecture.png",
    github:
      "https://github.com/komolafetemitope14/ai-cluster-reliability-lab",
  },
  {
    title: "IncidentFlow",
    category:
      "INFRASTRUCTURE · SRE · DEVOPS · OBSERVABILITY",
    description:
      "Containerized incident management application demonstrating infrastructure reliability, REST API development, PostgreSQL persistence, automated testing, continuous integration and application observability. Validated with 18 passing automated tests and a four-service Docker Compose environment.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "GitHub Actions",
      "Prometheus",
      "Grafana",
      "pytest",
    ],
    image:
      "projects/incidentflow/incidentflow-architecture.png",
    github:
      "https://github.com/komolafetemitope14/incidentflow",
  },
  {
    title: "OpsPilot MCP",
    category:
      "MCP · INFRASTRUCTURE · AI · SECURITY",
    description:
      "Secure Model Context Protocol server for AI-assisted infrastructure observability and diagnostics across PostgreSQL, Docker and Kubernetes, with deterministic diagnostics, least-privilege access, secret redaction and audit logging.",
    technologies: [
      "Python",
      "MCP",
      "PostgreSQL",
      "Docker",
      "Kubernetes",
    ],
    github:
      "https://github.com/komolafetemitope14/opspilot-mcp",
  },
  {
    title: "Full-Stack Todo App",
    category: "QA · CI/CD · FULL STACK",
    description:
      "Full-stack application with automated Cypress UI testing and Postman/Newman API tests integrated into a GitHub Actions CI/CD pipeline.",
    technologies: [
      "React",
      "Node.js",
      "Cypress",
      "GitHub Actions",
    ],
    github:
      "https://github.com/komolafetemitope14/Todo-app-testing-suite",
  },
  {
    title: "AWS Event Notification System",
    category: "AWS · SERVERLESS · AUTOMATION",
    description:
      "Event-driven AWS notification system designed around serverless architecture and messaging workflows for real-time operational alerts.",
    technologies: [
      "AWS",
      "Serverless",
      "Event Driven",
    ],
    github:
      "https://github.com/komolafetemitope14/Aws-event-notification-system",
  },
  {
    title: "Dockerized WordPress",
    category: "DOCKER · INFRASTRUCTURE",
    description:
      "Containerised WordPress deployment demonstrating service isolation, persistent storage, container networking and reproducible infrastructure.",
    technologies: [
      "Docker",
      "WordPress",
      "Networking",
    ],
    github:
      "https://github.com/komolafetemitope14/docker-wordpress",
  },
  {
    title: "React Dictionary",
    category: "REACT · WEB DEVELOPMENT",
    description:
      "Interactive React dictionary application featuring dynamic search, API-driven results and a responsive user interface.",
    technologies: [
      "React",
      "JavaScript",
      "API",
    ],
    github:
      "https://github.com/komolafetemitope14/React-dictionary-1",
  },
  {
    title: "Note App",
    category: "APPLICATION DEVELOPMENT",
    description:
      "Note management application demonstrating practical application development and a user-focused interface for organising notes.",
    technologies: [
      "Application Development",
    ],
    github:
      "https://github.com/komolafetemitope14/Note-App",
  },
  {
    title: "Universal Mail AI",
    category:
      "AI · FULL STACK · EMAIL AUTOMATION",
    description:
      "AI-first email client designed around a unified inbox, extensible email provider adapters, intelligent email summarization, smart reply generation and inbox prioritization using a modular application architecture.",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Prisma",
      "Tailwind CSS",
      "Anthropic AI",
      "Vercel",
    ],
    github:
      "https://github.com/komolafetemitope14/Universal-mail-ai",
  },
  {
    title: "E-Bookstore",
    category: "FULL STACK · E-COMMERCE · CI/CD",
    description:
      "Responsive e-commerce application featuring digital and physical product editions, customer authentication, PostgreSQL database integration, row-level security and automated CI/CD deployment. Currently undergoing user acceptance testing (UAT).",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "GitHub Actions",
      "GitHub Pages",
    ],
    website:
      "https://komolafetemitope14.github.io/e-bookstore/",
    websiteLabel: "View Live Website",
    github:
      "https://github.com/komolafetemitope14/e-bookstore",
  },
];

function Projects() {
  return (
    <section
      className="section projects"
      id="projects"
    >
      <div className="section-content">
        <p className="section-number">
          04 / PROJECTS
        </p>

        <h2 className="section-heading">
          Selected engineering
          <span> projects.</span>
        </h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.07,
              }}
              viewport={{ once: true }}
            >
              <p className="project-category">
                {project.category}
              </p>

              <h3>{project.title}</h3>

              {project.subtitle && (
                <p
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: 500,
                    lineHeight: 1.5,
                    marginBottom: "16px",
                  }}
                >
                  {project.subtitle}
                </p>
              )}

              {project.image && (
                <a
                  href={`${import.meta.env.BASE_URL}${project.image}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-image-link"
                >
                  <img
                    src={`${import.meta.env.BASE_URL}${project.image}`}
                    alt={project.imageAlt ?? `${project.title} system architecture`}
                    className="project-image"
                    loading="lazy"
                  />
                </a>
              )}

              <p className="project-description">
                {project.description}
              </p>

              {project.highlights && (
                <div
                  style={{
                    marginBottom: "20px",
                  }}
                >
                  <p
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      marginBottom: "10px",
                    }}
                  >
                    Engineering highlights
                  </p>

                  <ul
                    style={{
                      paddingLeft: "18px",
                      fontSize: "0.85rem",
                      lineHeight: 1.8,
                    }}
                  >
                    {project.highlights.map(
                      (highlight) => (
                        <li key={highlight}>
                          {highlight}
                        </li>
                      )
                    )}
                  </ul>
                </div>
              )}

              <div className="project-technologies">
                {project.technologies.map(
                  (technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  )
                )}
              </div>

              {project.note && (
                <p
                  style={{
                    fontSize: "0.78rem",
                    lineHeight: 1.6,
                    marginBottom: "16px",
                    opacity: 0.8,
                  }}
                >
                  {project.note}
                </p>
              )}

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                {project.website && (
                  <a
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    {project.websiteLabel ||
                      "View Website"}
                    <span>↗</span>
                  </a>
                )}

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View on GitHub
                  <span>↗</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
