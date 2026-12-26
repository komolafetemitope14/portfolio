import { motion } from "motion/react";

const contributions = [
  {
    repository: "TENSORPASS / AICONNECT",
    title: "Bookshop Demo Documentation – Technical Review & QA",
    type: "Independent Technical Review & Testing",
    status: "Review submitted · PR open",
    description:
      "Performed an independent technical review of the Bookshop demo documentation and validated the project setup, build process, playground modules and browser behaviour on Ubuntu with Node.js 26.",
    impact:
      "Reported 1,949 passing automated tests (1,736 general tests and 213 Playwright E2E tests), plus 11 additional browser and route checks. Identified setup prerequisites and provided actionable feedback to improve the developer onboarding experience.",
    technologies: [
      "Node.js",
      "npm",
      "Playwright",
      "TypeScript",
      "Software Testing",
      "Technical Documentation",
      "GitHub",
    ],
    url: "https://github.com/tensorpass/aiconnect/pull/894",
  },
  {
    repository: "TENSORPASS / AICONNECT",
    title: "Release Automation – Regression Testing & Code Review",
    type: "Technical Review & Testing",
    status: "Review completed · PR closed",
    description:
      "Reviewed a proposed safeguard designed to prevent GitHub Releases from proceeding when the changelog section is empty. Reproduced empty and whitespace-only changelog scenarios and verified the expected failure behaviour.",
    impact:
      "Validated the focused tests, full test suite, linting, type checking and build. The PR was subsequently closed by the maintainer because the failure scenario was not observed in their release process.",
    technologies: [
      "Node.js",
      "Automated Testing",
      "Release Automation",
      "Debugging",
      "GitHub Actions",
      "Code Review",
    ],
    url: "https://github.com/tensorpass/aiconnect/pull/779",
  },
  {
    repository: "TENSORPASS / AICONNECT",
    title: "Documentation Link Investigation",
    type: "Issue Investigation & Debugging",
    status: "Claimed · Investigation in progress",
    description:
      "Claimed and investigated an issue involving broken internal documentation links that were directing readers to the top of pages instead of the intended sections. Followed up with maintainers to identify the source repository and the appropriate place to implement a lasting correction.",
    impact:
      "Focused on tracing the documentation issue to its source so that corrections can be made at the appropriate level rather than relying on a workaround in the SDK repository.",
    technologies: [
      "Technical Documentation",
      "Debugging",
      "GitHub Issues",
      "Problem Solving",
      "Open-Source Collaboration",
    ],
    url: "https://github.com/tensorpass/aiconnect/issues/1208",
  },
];

function OpenSource() {
  return (
    <section className="section open-source" id="open-source">
      <div className="section-content">
        <p className="section-number">OPEN SOURCE</p>

        <h2 className="section-heading">
          Contributing to the
          <span> open-source community.</span>
        </h2>

        <p
          className="project-description"
          style={{
            maxWidth: "850px",
            marginBottom: "32px",
            lineHeight: 1.8,
          }}
        >
          Documenting my open-source journey through engineering,
          software testing, technical reviews, documentation,
          debugging and collaborative problem-solving.
        </p>

        <div className="projects-grid">
          {contributions.map((contribution, index) => (
            <motion.article
              className="project-card"
              key={contribution.url}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.07,
              }}
              viewport={{ once: true }}
            >
              <p className="project-category">
                {contribution.repository}
              </p>

              <h3>{contribution.title}</h3>

              <p
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  marginBottom: "12px",
                  lineHeight: 1.7,
                }}
              >
                {contribution.type}
              </p>

              <p
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "6px 12px",
                  marginBottom: "16px",
                  borderRadius: "20px",
                  border: "1px solid rgba(245, 158, 11, 0.35)",
                  background: "rgba(245, 158, 11, 0.08)",
                  color: "#f59e0b",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                }}
              >
                {contribution.status}
              </p>

              <p className="project-description">
                {contribution.description}
              </p>

              <p className="project-description">
                <strong>Impact: </strong>
                {contribution.impact}
              </p>

              <div className="project-technologies">
                {contribution.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <a
                href={contribution.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View GitHub Contribution
                <span>↗</span>
              </a>
            </motion.article>
          ))}
        </div>

        <p
          className="project-description"
          style={{
            marginTop: "28px",
            fontSize: "0.85rem",
            lineHeight: 1.7,
          }}
        >
          My contributions include independent reviews, testing
          and issue investigations. They are distinguished from
          code authored or changes merged by me.
        </p>
      </div>
    </section>
  );
}

export default OpenSource;
