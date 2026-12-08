import SiteHeader from "./SiteHeader.jsx";
import SiteFooter from "./SiteFooter.jsx";

export const legalPageScripts = [
  { src: "js/jquery.js" },
  { src: "js/popper.min.js" },
  { src: "js/bootstrap.min.js" },
  { src: "js/wow.js" },
  { src: "js/appear.js" },
  { src: "js/script.js" },
];

export default function LegalPageLayout({ title, sections }) {
  return (
    <div className={"page-wrapper"}>
      <SiteHeader />
      <main className={"legal-document"}>
        <section
          className={"page-title legal-document-title"}
          style={{ backgroundImage: "url(images/background/page-title.jpg)" }}
        >
          <div className={"auto-container"}>
            <div className={"title-outer text-center"}>
              <nav aria-label={"Breadcrumb"}>
                <ul className={"page-breadcrumb"}>
                  <li><a href={"/"}>Home</a></li>
                  <li aria-current={"page"}>{title}</li>
                </ul>
              </nav>
              <h1 className={"title"}>{title}</h1>
            </div>
          </div>
        </section>
        <div className={"auto-container legal-document-body"}>
          {sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
