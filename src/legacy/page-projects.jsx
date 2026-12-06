import SiteHeader from "../components/SiteHeader.jsx";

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
    "src": "js/slick.min.js"
  },
  {
    "src": "js/slick-animation.min.js"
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
            {"Projects"}
          </li>
          {" "}
        </ul>
        {" "}
        <h1 className={"title"}>
          {"Projects"}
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
  <section className={"project-section"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"outer-box"}>
        {" "}
        <div className={"row project-slider-v1"}>
          {" "}
          {" "}
          <div className={"project-block col-lg-3 col-md-6 wow fadeInUp"}>
            {" "}
            <div className={"inner-box"}>
              {" "}
              <div className={"hover-lines"}></div>
              {" "}
              <div className={"image-box"}>
                {" "}
                <figure className={"image"}>
                  <img src={"images/resource/projectv1-1.jpg"} alt={""} />
                </figure>
                {" "}
                <div className={"content-box"}>
                  {" "}
                  <span>
                    {"Branding"}
                  </span>
                  {" "}
                  <h4 className={"title"}>
                    <a href={"/page-project-details"}>
                      {"App integration"}
                    </a>
                  </h4>
                  {" "}
                  <a href={"/page-project-details"} className={"arrow-btn"}>
                    <i className={"fa-solid fa-arrow-right"}></i>
                  </a>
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
          <div className={"project-block col-lg-3 col-md-6 wow fadeInUp"} data-wow-delay={"200ms"}>
            {" "}
            <div className={"inner-box"}>
              {" "}
              <div className={"hover-lines"}></div>
              {" "}
              <div className={"image-box"}>
                {" "}
                <figure className={"image"}>
                  <img src={"images/resource/projectv1-2.jpg"} alt={""} />
                </figure>
                {" "}
                <div className={"content-box"}>
                  {" "}
                  <span>
                    {"Branding"}
                  </span>
                  {" "}
                  <h4 className={"title"}>
                    <a href={"/page-project-details"}>
                      {"App integration"}
                    </a>
                  </h4>
                  {" "}
                  <a href={"/page-project-details"} className={"arrow-btn"}>
                    <i className={"fa-solid fa-arrow-right"}></i>
                  </a>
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
          <div className={"project-block col-lg-3 col-md-6 wow fadeInUp"} data-wow-delay={"400ms"}>
            {" "}
            <div className={"inner-box"}>
              {" "}
              <div className={"hover-lines"}></div>
              {" "}
              <div className={"image-box"}>
                {" "}
                <figure className={"image"}>
                  <img src={"images/resource/projectv1-3.jpg"} alt={""} />
                </figure>
                {" "}
                <div className={"content-box"}>
                  {" "}
                  <span>
                    {"Branding"}
                  </span>
                  {" "}
                  <h4 className={"title"}>
                    <a href={"/page-project-details"}>
                      {"App integration"}
                    </a>
                  </h4>
                  {" "}
                  <a href={"/page-project-details"} className={"arrow-btn"}>
                    <i className={"fa-solid fa-arrow-right"}></i>
                  </a>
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
          <div className={"project-block col-lg-3 col-md-6 wow fadeInUp"} data-wow-delay={"600ms"}>
            {" "}
            <div className={"inner-box"}>
              {" "}
              <div className={"hover-lines"}></div>
              {" "}
              <div className={"image-box"}>
                {" "}
                <figure className={"image"}>
                  <img src={"images/resource/projectv1-4.jpg"} alt={""} />
                </figure>
                {" "}
                <div className={"content-box"}>
                  {" "}
                  <span>
                    {"Branding"}
                  </span>
                  {" "}
                  <h4 className={"title"}>
                    <a href={"/page-project-details"}>
                      {"App integration"}
                    </a>
                  </h4>
                  {" "}
                  <a href={"/page-project-details"} className={"arrow-btn"}>
                    <i className={"fa-solid fa-arrow-right"}></i>
                  </a>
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
          <div className={"project-block col-lg-3 col-md-6 wow fadeInUp"}>
            {" "}
            <div className={"inner-box"}>
              {" "}
              <div className={"hover-lines"}></div>
              {" "}
              <div className={"image-box"}>
                {" "}
                <figure className={"image"}>
                  <img src={"images/resource/projectv1-1.jpg"} alt={""} />
                </figure>
                {" "}
                <div className={"content-box"}>
                  {" "}
                  <span>
                    {"Branding"}
                  </span>
                  {" "}
                  <h4 className={"title"}>
                    <a href={"/page-project-details"}>
                      {"App integration"}
                    </a>
                  </h4>
                  {" "}
                  <a href={"/page-project-details"} className={"arrow-btn"}>
                    <i className={"fa-solid fa-arrow-right"}></i>
                  </a>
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
          <div className={"project-block col-lg-3 col-md-6 wow fadeInUp"} data-wow-delay={"200ms"}>
            {" "}
            <div className={"inner-box"}>
              {" "}
              <div className={"hover-lines"}></div>
              {" "}
              <div className={"image-box"}>
                {" "}
                <figure className={"image"}>
                  <img src={"images/resource/projectv1-2.jpg"} alt={""} />
                </figure>
                {" "}
                <div className={"content-box"}>
                  {" "}
                  <span>
                    {"Branding"}
                  </span>
                  {" "}
                  <h4 className={"title"}>
                    <a href={"/page-project-details"}>
                      {"App integration"}
                    </a>
                  </h4>
                  {" "}
                  <a href={"/page-project-details"} className={"arrow-btn"}>
                    <i className={"fa-solid fa-arrow-right"}></i>
                  </a>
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
          <div className={"project-block col-lg-3 col-md-6 wow fadeInUp"} data-wow-delay={"400ms"}>
            {" "}
            <div className={"inner-box"}>
              {" "}
              <div className={"hover-lines"}></div>
              {" "}
              <div className={"image-box"}>
                {" "}
                <figure className={"image"}>
                  <img src={"images/resource/projectv1-3.jpg"} alt={""} />
                </figure>
                {" "}
                <div className={"content-box"}>
                  {" "}
                  <span>
                    {"Branding"}
                  </span>
                  {" "}
                  <h4 className={"title"}>
                    <a href={"/page-project-details"}>
                      {"App integration"}
                    </a>
                  </h4>
                  {" "}
                  <a href={"/page-project-details"} className={"arrow-btn"}>
                    <i className={"fa-solid fa-arrow-right"}></i>
                  </a>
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
          <div className={"project-block col-lg-3 col-md-6 wow fadeInUp"} data-wow-delay={"600ms"}>
            {" "}
            <div className={"inner-box"}>
              {" "}
              <div className={"hover-lines"}></div>
              {" "}
              <div className={"image-box"}>
                {" "}
                <figure className={"image"}>
                  <img src={"images/resource/projectv1-4.jpg"} alt={""} />
                </figure>
                {" "}
                <div className={"content-box"}>
                  {" "}
                  <span>
                    {"Branding"}
                  </span>
                  {" "}
                  <h4 className={"title"}>
                    <a href={"/page-project-details"}>
                      {"App integration"}
                    </a>
                  </h4>
                  {" "}
                  <a href={"/page-project-details"} className={"arrow-btn"}>
                    <i className={"fa-solid fa-arrow-right"}></i>
                  </a>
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
      {" "}
      {" "}
    </>
  );
}
