import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import { projects } from "../projects.js";

export const pageTitle = "WebNex | Projects";
export const pageDirection = "ltr";
export const bodyClassName = "";
export const htmlClassName = "";
export const pageStylesheets = [
  "css/bootstrap.min.css",
  "css/slick-theme.css",
  "css/slick.css",
  "css/style.css"
];
export const pageScripts = [
  {
    "src": "js/jquery.js"
  },
  {
    "src": "js/popper.min.js"
  },
  {
    "src": "js/bootstrap.min.js"
  },
  {
    "src": "js/jquery.fancybox.js"
  },
  {
    "src": "js/wow.js"
  },
  {
    "src": "js/appear.js"
  },
  {
    "src": "js/script.js"
  }
];

export default function PagePageProjects() {
  return (
    <>
      <div className={"preloader"}></div>
      <div className={"page-wrapper"}>
        <SiteHeader />
        <section
          className={"page-title"}
          style={{ backgroundImage: "url(images/background/page-title.jpg)" }}
        >
          <div className={"auto-container"}>
            <div className={"title-outer text-center"}>
              <ul className={"page-breadcrumb"}>
                <li><a href={"/"}>{"Home"}</a></li>
                <li>{"Projects"}</li>
              </ul>
              <h1 className={"title"}>{"Projects"}</h1>
            </div>
          </div>
        </section>

        <section className={"project-section portfolio-projects-section"}>
          <div className={"auto-container"}>
            <div className={"sec-title-two text-center"}>
              <h2>{"Our Projects"}</h2>
            </div>
            <div className={"row portfolio-projects-grid"}>
              {projects.map((project, index) => (
                <article
                  className={"col-lg-6 col-md-6 wow fadeInUp"}
                  data-wow-delay={index ? `${index * 200}ms` : undefined}
                  key={project.id}
                >
                  <div className={"portfolio-project-card"}>
                    <a
                      className={"portfolio-project-image"}
                      href={`/project-details?project=${project.id}`}
                      aria-label={`View ${project.name} project details`}
                    >
                      <img src={project.image} alt={project.imageAlt} />
                    </a>
                    <div className={"portfolio-project-content"}>
                      <span className={"portfolio-project-category"}>{project.category}</span>
                      <h3>
                        <a href={`/project-details?project=${project.id}`}>{project.name}</a>
                      </h3>
                      <div className={"portfolio-project-links"}>
                        <a href={`/project-details?project=${project.id}`}>
                          {"Project details"}
                          <i className={"fa-solid fa-arrow-right"}></i>
                        </a>
                        <a href={project.website} target={"_blank"} rel={"noopener noreferrer"}>
                          {"Visit website"}
                          <i className={"fa-solid fa-arrow-up-right-from-square"}></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <SiteFooter />
      </div>
    </>
  );
}
