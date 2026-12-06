import SiteHeader from "../components/SiteHeader.jsx";

import { services } from "../services.js";

export const pageTitle = "WebNex | Service Details";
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

export default function PagePageServiceDetails() {
  const serviceSlug = new URLSearchParams(window.location.search).get("service");
  const selectedService = services.find((service) => service.slug === serviceSlug) || services[0];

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
          {selectedService.title}
        </h1>
        {" "}
      </div>
      {" "}
    </div>
    {" "}
  </section>
  {" "}
  {" "}
  <section className={"services-details"}>
    {" "}
    <div className={"container"}>
      {" "}
      <div className={"row"}>
        {" "}
        {" "}
        <div className={"col-xl-4 col-lg-4"}>
          {" "}
          <div className={"service-sidebar"}>
            {" "}
            {" "}
            <div className={"sidebar-widget service-sidebar-single"}>
              {" "}
              <div className={"sidebar-service-list"}>
                {" "}
                <ul>
                  {services.map((service) => (
                    <li
                      className={selectedService.slug === service.slug ? "current" : ""}
                      key={service.slug}
                    >
                      <a
                        href={`/page-service-details?service=${service.slug}`}
                        className={selectedService.slug === service.slug ? "current" : ""}
                      >
                        <i className={"fas fa-angle-right"}></i>
                        <span>{service.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                {" "}
              </div>
              {" "}
              <div className={"service-details-help"}>
                {" "}
                <div className={"help-shape-1"}></div>
                {" "}
                <div className={"help-shape-2"}></div>
                {" "}
                <h2 className={"help-title"}>
                  {"Contact with "}
                  <br />
                  {" us for any "}
                  <br />
                  {" advice"}
                </h2>
                {" "}
                <div className={"help-icon"}>
                  {" "}
                  <span className={" lnr-icon-phone-handset"}></span>
                  {" "}
                </div>
                {" "}
                <div className={"help-contact"}>
                  {" "}
                  <p>
                    {"Need help? Talk to an expert"}
                  </p>
                  {" "}
                  <a href={"tel:12463330079"}>
                    {"+892 ( 123 ) 112 - 9999"}
                  </a>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className={"sidebar-widget service-sidebar-single mt-4"}>
                {" "}
                <div className={"service-sidebar-single-btn wow fadeInUp"} data-wow-delay={"0.5s"} data-wow-duration={"1200m"}>
                  {" "}
                  <a href={""} className={"theme-btn d-grid"}>
                    <span className={"btn-title"}>
                      <span className={"fas fa-file-pdf"}></span>
                      {" download pdf file"}
                    </span>
                  </a>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"col-xl-8 col-lg-8"}>
          {" "}
          <div className={"services-details__content"}>
            {" "}
            <img src={"images/resource/service-details.jpg"} alt={selectedService.title} />
            {" "}
            <h3 className={"mt-4"}>
              {`${selectedService.title} Overview`}
            </h3>
            {" "}
            <p>
              {selectedService.summary}
            </p>
            {" "}
            <p>
              {selectedService.overview}
            </p>
            {" "}
            <div className={"content mt-40"}>
              {" "}
              <div className={"text"}>
                {" "}
                <h3>
                  {"How We Work"}
                </h3>
                {" "}
                <p>
                  {selectedService.approach}
                </p>
                {" "}
                <blockquote className={"blockquote-one"}>
                  {selectedService.overview}
                </blockquote>
                {" "}
              </div>
              {" "}
              <div className={"feature-list mt-4"}>
                {" "}
                <div className={"row clearfix"}>
                  {" "}
                  {selectedService.highlights.map((highlight, index) => (
                    <div className={"col-lg-6 col-md-6 col-sm-12 column"} key={highlight.title}>
                      <img
                        className={"mb-3"}
                        src={`images/resource/service-d${index + 1}.jpg`}
                        alt={highlight.title}
                      />
                      <h4>{highlight.title}</h4>
                      <p>{highlight.text}</p>
                    </div>
                  ))}
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"innerpage mt-25"}>
              {" "}
              <h3>
                {`${selectedService.title} FAQs`}
              </h3>
              {" "}
              <p>
                {"Here are answers to common questions about this service."}
              </p>
              {" "}
              <ul className={"accordion-box wow fadeInRight"}>
                {selectedService.faqs.map((faq, index) => (
                  <li
                    className={`accordion block ${index === 0 ? "active-block" : ""}`}
                    key={faq.question}
                  >
                    <div className={`acc-btn ${index === 0 ? "active" : ""}`}>
                      {faq.question}
                      <div className={"icon fa fa-plus"}></div>
                    </div>
                    <div className={`acc-content ${index === 0 ? "current" : ""}`}>
                      <div className={"content"}>
                        <div className={"text"}>{faq.answer}</div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
      </div>
      {" "}
    </div>
    {" "}
  </section>
  {" "}
  {" "}
  {" "}
  <footer className={"main-footer footer-style-three"}>
    {" "}
    {" "}
    <div className={"widgets-section"}>
      {" "}
      <div className={"auto-container"}>
        {" "}
        <div className={"row"}>
          {" "}
          {" "}
          <div className={"footer-column col-lg-3 col-md-6 col-sm-12"}>
            {" "}
            <div className={"footer-widget about-widget"}>
              {" "}
              <div className={"widget-content"}>
                {" "}
                <div className={"logo"}>
                  <img src={"images/webnex-logo.svg"} alt={""} />
                </div>
                {" "}
                <div className={"text"}>
                  {"We create clear, reliable digital experiences for businesses ready to grow."}
                </div>
                {" "}
                <ul className={"social-icon-two"}>
                  {" "}
                  <li>
                    <a href={"#"}>
                      <i className={"fab fa-facebook-f"}></i>
                    </a>
                  </li>
                  {" "}
                  <li>
                    <a href={"#"}>
                      <i className={"fab fa-twitter"}></i>
                    </a>
                  </li>
                  {" "}
                  <li>
                    <a href={"#"}>
                      <i className={"fab fa-instagram"}></i>
                    </a>
                  </li>
                  {" "}
                  <li>
                    <a href={"#"}>
                      <i className={"fab fa-pinterest-p"}></i>
                    </a>
                  </li>
                  {" "}
                </ul>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"footer-column col-lg-2 col-md-6 col-sm-12 mb-0"}>
            {" "}
            <div className={"footer-widget links-widget"}>
              {" "}
              <h4 className={"widget-title"}>
                {"explore"}
              </h4>
              {" "}
              <div className={"widget-content"}>
                {" "}
                <ul className={"user-links"}>
                  {" "}
                  <li>
                    <a href={"#"}>
                      {"About"}
                    </a>
                  </li>
                  {" "}
                  <li>
                    <a href={"#"}>
                      {"Meet our team"}
                    </a>
                  </li>
                  {" "}
                  <li>
                    <a href={"#"}>
                      {"Case stories"}
                    </a>
                  </li>
                  {" "}
                  <li>
                    <a href={"#"}>
                      {"Latest news"}
                    </a>
                  </li>
                  {" "}
                  <li>
                    <a href={"#"}>
                      {"Contact"}
                    </a>
                  </li>
                  {" "}
                </ul>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"footer-column col-lg-3 col-md-6 col-sm-12 mb-0"}>
            {" "}
            <div className={"footer-widget contact-widget"}>
              {" "}
              <h4 className={"widget-title"}>
                {"Contact"}
              </h4>
              {" "}
              <div className={"widget-content"}>
                {" "}
                <div className={"text"}>
                  {"66 Road broklyn street new"}
                  <br />
                  {" york. United states of"}
                  <br />
                  {"america"}
                </div>
                {" "}
                <ul className={"contact-info"}>
                  {" "}
                  <li>
                    <a href={"#"}>
                      {"92 666 888 0000"}
                    </a>
                  </li>
                  {" "}
                  <li>
                    <a href={"#"}>
                      {"needhelp@company.com"}
                    </a>
                  </li>
                  {" "}
                </ul>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"footer-column col-lg-4 col-md-6 col-sm-12"}>
            {" "}
            <div className={"footer-widget newsletter-widget"}>
              {" "}
              <div className={"sec-title"}>
                {" "}
                <h4 className={"widget-title"}>
                  {"Sign up for newsletter"}
                </h4>
                {" "}
              </div>
              {" "}
              <div className={"subscribe-form"}>
                {" "}
                <form method={"post"} action={"#"}>
                  {" "}
                  <div className={"form-group"}>
                    {" "}
                    <input type={"email"} name={"email"} className={"email"} defaultValue={""} placeholder={" Email Address"} required={true} />
                    {" "}
                    <button type={"submit"}>
                      <i className={"icon fa fa-paper-plane"}></i>
                    </button>
                    {" "}
                  </div>
                  {" "}
                </form>
                {" "}
              </div>
              {" "}
              <div className={"text"}>
                <i className={"fa-regular fa-circle-check"}></i>
                {"I agree to all terms and policies"}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </div>
    {" "}
    {" "}
    <div className={"footer-bottom"}>
      {" "}
      <div className={"auto-container"}>
        {" "}
        <div className={"inner-container"}>
          {" "}
          <div className={"copyright-text"}>
            {"© Copyright 2023 by company.com"}
          </div>
          {" "}
          <div className={"scroll-to-top scroll-to-target arrow-btn"} data-target={"html"}>
            <i className={"fa-sharp fa-solid fa-arrow-up"}></i>
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </div>
    {" "}
  </footer>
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
