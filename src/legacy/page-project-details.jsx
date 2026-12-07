import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import { projects } from "../projects.js";

export const pageTitle = "WebNex | Project Details";
export const pageDirection = "ltr";
export const bodyClassName = "";
export const htmlClassName = "";
export const pageStylesheets = [
  "css/bootstrap.min.css",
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
    "src": "js/wow.js"
  },
  {
    "src": "js/appear.js"
  },
  {
    "src": "js/script.js"
  }
];

export default function PagePageProjectDetails() {
  const projectId = new URLSearchParams(window.location.search).get("project");
  const project = projectId
    ? projects.find((projectItem) => projectItem.id === projectId)
    : projects[0];
  const relatedProjects = project
    ? projects.filter((projectItem) => projectItem.id !== project.id)
    : [];

  if (!project) {
    return <main className={"legacy-load-error"} role={"alert"}>{"Project not found."}</main>;
  }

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
                <li><a href={"/projects"}>{"Projects"}</a></li>
                <li>{project.name}</li>
              </ul>
              <h1 className={"title"}>{project.name}</h1>
            </div>
          </div>
        </section>

        <section className={"project-details"}>
          <div className={"container"}>
            <div className={"project-details__top"}>
              <div className={"project-details__img"}>
                <img src={project.image} alt={project.imageAlt} />
              </div>
            </div>

            <div className={"row justify-content-center"}>
              <div className={"col-xl-10"}>
                <div className={"project-details__content-right"}>
                  <div className={"project-details__details-box pb-25"}>
                    <div className={"row"}>
                      {[
                        { label: "Client", value: project.client },
                        { label: "Project type", value: project.category },
                        { label: project.contextLabel, value: project.context },
                      ].map((detail) => (
                        <div className={"col-6 col-md-3"} key={detail.label}>
                          <p className={"project-details__client"}>{detail.label}</p>
                          <h4 className={"project-details__name"}>{detail.value}</h4>
                        </div>
                      ))}
                      <div className={"col-6 col-md-3"}>
                        <p className={"project-details__client"}>{"Website"}</p>
                        <h4 className={"project-details__name"}>
                          <a href={project.website} target={"_blank"} rel={"noopener noreferrer"}>
                            {new URL(project.website).hostname}
                          </a>
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={"project-details__content"}>
              <div className={"row"}>
                <div className={"col-xl-12"}>
                  <div className={"project-details__content-left"}>
                    <h3 className={"mb-4 mt-5"}>{`About ${project.name}`}</h3>
                    <p>{project.description}</p>
                    <ul className={"list-style-two mb-0"}>
                      {project.highlights.map((highlight) => (
                        <li key={highlight}>
                          <i className={"fa fa-check-circle"}></i>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    <a
                      className={"theme-btn btn-style-one mt-4"}
                      href={project.website}
                      target={"_blank"}
                      rel={"noopener noreferrer"}
                    >
                      <span className={"btn-title"}>{"Visit website"}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {relatedProjects.length > 0 && (
          <section className={"project-section-three pt-0 related-projects-section"}>
            <div className={"full-container"}>
              <div className={"sec-title-two text-center"}>
                <h2>{"Explore More Projects"}</h2>
              </div>
              <div className={"row justify-content-center"}>
                {relatedProjects.map((relatedProject) => (
                  <div
                    className={"project-block-three related-project-card col-lg-4 col-md-6 col-sm-12"}
                    key={relatedProject.id}
                  >
                    <div className={"inner-box"}>
                      <div className={"image-box"}>
                        <figure className={"image overlay-anim"}>
                          <img src={relatedProject.image} alt={relatedProject.imageAlt} />
                        </figure>
                      </div>
                      <div className={"content-box"}>
                        <span>{relatedProject.category}</span>
                        <h4 className={"title"}>{relatedProject.name}</h4>
                        <a
                          href={`/project-details?project=${relatedProject.id}`}
                          className={"more"}
                          aria-label={`View ${relatedProject.name} project details`}
                        >
                          <i className={"fa fa-arrow-right-long"}></i>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
        <SiteFooter />
      </div>
    </>
  );
}
