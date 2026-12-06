import CopyrightLinks from "./CopyrightLinks.jsx";
import { services } from "../services.js";
import orangeLogo from "../../images/Orangelogo.webp";

const footerServiceSlugs = [
  "website-development",
  "web-application-development",
  "erp-crm-software-development",
  "seo-digital-marketing",
  "meta-ads-management",
];

export default function SiteFooter() {
  return (
    <footer className={"main-footer footer-style-three"}>
      <div className={"widgets-section"}>
        <div className={"auto-container"}>
          <div className={"row"}>
            <div className={"footer-column col-lg-3 col-md-6 col-sm-12"}>
              <div className={"footer-widget about-widget"}>
                <div className={"widget-content"}>
                  <div className={"logo"}>
                    <a href={"/"} className={"site-brand footer-site-brand"}>
                      <img className={"site-brand-mark"} src={orangeLogo} alt={""} />
                      <span className={"site-brand-name"}>{"WebNex"}</span>
                    </a>
                  </div>
                  <div className={"text"}>
                    {"We create clear, reliable digital experiences for businesses ready to grow."}
                  </div>
                  <ul className={"social-icon-two"}>
                    <li><a href={"#"} aria-label={"Facebook"}><i className={"fab fa-facebook-f"}></i></a></li>
                    <li><a href={"#"} aria-label={"Twitter"}><i className={"fab fa-twitter"}></i></a></li>
                    <li><a href={"#"} aria-label={"Instagram"}><i className={"fab fa-instagram"}></i></a></li>
                    <li><a href={"#"} aria-label={"Pinterest"}><i className={"fab fa-pinterest-p"}></i></a></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className={"footer-column col-lg-2 col-md-6 col-sm-12 mb-0"}>
              <div className={"footer-widget links-widget"}>
                <h4 className={"widget-title"}>{"Explore"}</h4>
                <div className={"widget-content"}>
                  <ul className={"user-links"}>
                    <li><a href={"/about"}>{"About"}</a></li>
                    <li><a href={"/team"}>{"Meet our team"}</a></li>
                    <li><a href={"/projects"}>{"Case stories"}</a></li>
                    <li><a href={"/news-grid"}>{"Latest news"}</a></li>
                    <li><a href={"/contact"}>{"Contact"}</a></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className={"footer-column col-lg-4 col-md-6 col-sm-12 mb-0"}>
              <div className={"footer-widget links-widget"}>
                <h4 className={"widget-title"}>{"Services"}</h4>
                <div className={"widget-content"}>
                  <ul className={"user-links"}>
                    {services.filter((service) => footerServiceSlugs.includes(service.slug)).map((service) => (
                      <li key={service.slug}>
                        <a href={`/service-details?service=${service.slug}`}>{service.title}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className={"footer-column col-lg-3 col-md-6 col-sm-12 mb-0"}>
              <div className={"footer-widget contact-widget"}>
                <h4 className={"widget-title"}>{"Contact"}</h4>
                <div className={"widget-content"}>
                  <div className={"text"}>
                    <i className={"fa-solid fa-location-dot footer-contact-icon"} aria-hidden={"true"}></i>
                    {"Sector 127, Mohali, India"}
                  </div>
                  <ul className={"contact-info"}>
                    <li>
                      <a href={"#"}>
                        <i className={"fa-solid fa-phone footer-contact-icon"} aria-hidden={"true"}></i>
                        {"9206226635"}
                      </a>
                    </li>
                    <li>
                      <a href={"mailto:work.webnex@gmail.com"}>
                        <i className={"fa-solid fa-envelope footer-contact-icon"} aria-hidden={"true"}></i>
                        {"work.webnex@gmail.com"}
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={"footer-bottom"}>
        <div className={"auto-container"}>
          <div className={"inner-container"}>
            <CopyrightLinks />
            <button
              type={"button"}
              className={"back-to-top-button"}
              aria-label={"Scroll to top"}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <i className={"fa-sharp fa-solid fa-arrow-up"}></i>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
