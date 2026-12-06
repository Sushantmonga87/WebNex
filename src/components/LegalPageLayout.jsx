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
        <section className={"legal-document-title"}>
          <div className={"auto-container"}>
            <h1>{title}</h1>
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
