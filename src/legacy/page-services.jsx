import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";

import { services } from "../services.js";

export const pageTitle = "WebNex | Digital Services";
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

export default function PagePageServices() {
  return (
    <>
      {" "}
      <div className={"preloader"}></div>
      {" "}
      <div className={"page-wrapper"}>
  {" "}
  {" "}
  <SiteHeader />
  {" "}
  {" "}
  {" "}
  <section className={"page-title"} style={{ "backgroundImage": "url(images/background/page-title.jpg)" }}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"title-outer text-center"}>
        {" "}
        <ul className={"page-breadcrumb"}>
          {" "}
          <li>
            <a href={"/"}>
              {"Home"}
            </a>
          </li>
          {" "}
          <li>
            {"Services"}
          </li>
          {" "}
        </ul>
        {" "}
        <h1 className={"title"}>
          {"Services"}
        </h1>
        {" "}
      </div>
      {" "}
    </div>
    {" "}
  </section>
  {" "}
  {" "}
  {" "}
    <section className={"services-section-five"}>
    <div className={"auto-container"}>
      <div className={"sec-title text-center"}>
        <span className={"sub-title"}>What we do</span>
        <h2>Digital services built around your business</h2>
        <div className={"text"}>From your first website to custom business software, we design, build, and support digital solutions that help you grow.</div>
      </div>
      <div className={"row"}>
        {services.map((service, index) => (
          <div className={"service-block-five col-lg-3 col-sm-6"} key={service.slug}>
            <div className={"inner-box"}>
              <div className={"icon-box"}>
                <figure className={"image"}>
                  <img src={`images/resource/service5-${(index % 4) + 1}.png`} alt={service.title} />
                </figure>
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className={"content-box"}>
                <h4 className={"title"}>{service.title}</h4>
                <div className={"text"}>{service.summary}</div>
                <a href={`/page-service-details?service=${service.slug}`} className={"view-more"}>
                  <i className={"fa fa-arrow-right"}></i>
                  {"Learn more"}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
  {" "}
  {" "}
  {" "}
  <SiteFooter />
  {" "}
  {" "}
</div>
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
    </>
  );
}
