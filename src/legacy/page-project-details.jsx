import SiteHeader from "../components/SiteHeader.jsx";

export const pageTitle = "WebNex - Web Development & Digital Marketing";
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
    "src": "js/mixitup.js"
  },
  {
    "src": "js/script.js"
  }
];

export default function PagePageProjectDetails() {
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
            {"Project"}
          </li>
          {" "}
        </ul>
        {" "}
        <h1 className={"title"}>
          {"Project Details"}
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
  <section className={"project-details"}>
    {" "}
    <div className={"container"}>
      {" "}
      <div className={"row"}>
        {" "}
        <div className={"col-xl-12"}>
          {" "}
          <div className={"project-details__top"}>
            {" "}
            <div className={"project-details__img"}>
              {" "}
              <img src={"images/resource/project-details.jpg"} alt={""} />
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <div className={"row justify-content-center"}>
        {" "}
        <div className={"col-xl-10"}>
          {" "}
          <div className={"project-details__content-right"}>
            {" "}
            <div className={"project-details__details-box pb-25"}>
              {" "}
              <div className={"row"}>
                {" "}
                <div className={"col-6 col-md-3"}>
                  {" "}
                  <p className={"project-details__client"}>
                    {"Date"}
                  </p>
                  {" "}
                  <h4 className={"project-details__name"}>
                    {"10 January, 2023"}
                  </h4>
                  {" "}
                </div>
                {" "}
                <div className={"col-6 col-md-3"}>
                  {" "}
                  <p className={"project-details__client"}>
                    {"Client"}
                  </p>
                  {" "}
                  <h4 className={"project-details__name"}>
                    {"Kodesolution Ltd"}
                  </h4>
                  {" "}
                </div>
                {" "}
                <div className={"col-6 col-md-3"}>
                  {" "}
                  <p className={"project-details__client"}>
                    {"Website"}
                  </p>
                  {" "}
                  <h4 className={"project-details__name"}>
                    {"www.domain.com"}
                  </h4>
                  {" "}
                </div>
                {" "}
                <div className={"col-6 col-md-3"}>
                  {" "}
                  <p className={"project-details__client"}>
                    {"Location"}
                  </p>
                  {" "}
                  <h4 className={"project-details__name"}>
                    {"New York, USA"}
                  </h4>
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
      <div className={"project-details__content"}>
        {" "}
        <div className={"row"}>
          {" "}
          <div className={"col-xl-12"}>
            {" "}
            <div className={"project-details__content-left"}>
              {" "}
              <h3 className={"mb-4 mt-5"}>
                {"Here to Know About This Project"}
              </h3>
              {" "}
              <p className={""}>
                {"From strategy and design to development and ongoing support, we create digital solutions that help your business work smarter and grow online."}
              </p>
              {" "}
              <p className={"mb-5"}>
                {"From strategy and design to development and ongoing support, we create digital solutions that help your business work smarter and grow online."}
              </p>
              {" "}
              <ul className={"list-style-two mb-0"}>
                {" "}
                <li>
                  <i className={"fa fa-check-circle"}></i>
                  {"We create clear, reliable digital experiences for businesses ready to grow."}
                </li>
                {" "}
                <li>
                  <i className={"fa fa-check-circle"}></i>
                  {" Vitae pariatur molestiae odit quos enim"}
                </li>
                {" "}
                <li>
                  <i className={"fa fa-check-circle"}></i>
                  {" Beyond more stoic this along goodness hey this"}
                </li>
                {" "}
                <li>
                  <i className={"fa fa-check-circle"}></i>
                  {" Officiis autem similique sequi labore"}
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
      </div>
      {" "}
      <div className={"row"}>
        {" "}
        <div className={"col-xl-12"}>
          {" "}
          <div className={"project-details__pagination-box"}>
            {" "}
            <ul className={"project-details__pagination list-unstyled clearfix"}>
              {" "}
              <li className={"next"}>
                {" "}
                <div className={"icon"}>
                  {" "}
                  <a href={"#"} aria-label={"Previous"}>
                    <i className={"lnr lnr-icon-arrow-left"}></i>
                  </a>
                  {" "}
                </div>
                {" "}
                <div className={"content"}>
                  {"Previous"}
                </div>
                {" "}
              </li>
              {" "}
              <li className={"count"}>
                <a href={"#"}></a>
              </li>
              {" "}
              <li className={"count"}>
                <a href={"#"}></a>
              </li>
              {" "}
              <li className={"count"}>
                <a href={"#"}></a>
              </li>
              {" "}
              <li className={"count"}>
                <a href={"#"}></a>
              </li>
              {" "}
              <li className={"previous"}>
                {" "}
                <div className={"content"}>
                  {"Next"}
                </div>
                {" "}
                <div className={"icon"}>
                  {" "}
                  <a href={"#"} aria-label={"Previous"}>
                    <i className={"lnr lnr-icon-arrow-right"}></i>
                  </a>
                  {" "}
                </div>
                {" "}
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
    </div>
    {" "}
  </section>
  {" "}
  {" "}
  {" "}
  <section className={"project-section-three pt-0"}>
    {" "}
    <div className={"full-container"}>
      {" "}
      <div className={"sec-title-two text-center"}>
        {" "}
        <h2>
          {"Our Latest Working "}
          <br />
          {"Showcase"}
        </h2>
        {" "}
      </div>
      {" "}
      <div className={"row project-slider-v3"}>
        {" "}
        {" "}
        <div className={"project-block-three col-lg-4 col-md-6 col-sm-12"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <img src={"images/resource/project3-1.png"} alt={""} />
              </figure>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <span>
                {"Facilitation"}
              </span>
              {" "}
              <h4 className={"title"}>
                {"Website Development"}
              </h4>
              {" "}
              <a href={"/page-project-details"} className={"more"}>
                <i className={"fa fa-arrow-right-long"}></i>
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"project-block-three col-lg-4 col-md-6 col-sm-12"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <img src={"images/resource/project3-2.png"} alt={""} />
              </figure>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <span>
                {"Facilitation"}
              </span>
              {" "}
              <h4 className={"title"}>
                {"Website Development"}
              </h4>
              {" "}
              <a href={"/page-project-details"} className={"more"}>
                <i className={"fa fa-arrow-right-long"}></i>
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"project-block-three col-lg-4 col-md-6 col-sm-12"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <img src={"images/resource/project3-2.png"} alt={""} />
              </figure>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <span>
                {"Facilitation"}
              </span>
              {" "}
              <h4 className={"title"}>
                {"Website Development"}
              </h4>
              {" "}
              <a href={"/page-project-details"} className={"more"}>
                <i className={"fa fa-arrow-right-long"}></i>
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"project-block-three col-lg-4 col-md-6 col-sm-12"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <img src={"images/resource/project3-1.png"} alt={""} />
              </figure>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <span>
                {"Facilitation"}
              </span>
              {" "}
              <h4 className={"title"}>
                {"Website Development"}
              </h4>
              {" "}
              <a href={"/page-project-details"} className={"more"}>
                <i className={"fa fa-arrow-right-long"}></i>
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"project-block-three col-lg-4 col-md-6 col-sm-12"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <img src={"images/resource/project3-2.png"} alt={""} />
              </figure>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <span>
                {"Facilitation"}
              </span>
              {" "}
              <h4 className={"title"}>
                {"Website Development"}
              </h4>
              {" "}
              <a href={"/page-project-details"} className={"more"}>
                <i className={"fa fa-arrow-right-long"}></i>
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"project-block-three col-lg-4 col-md-6 col-sm-12"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <img src={"images/resource/project3-2.png"} alt={""} />
              </figure>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <span>
                {"Facilitation"}
              </span>
              {" "}
              <h4 className={"title"}>
                {"Website Development"}
              </h4>
              {" "}
              <a href={"/page-project-details"} className={"more"}>
                <i className={"fa fa-arrow-right-long"}></i>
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
      {" "}
    </>
  );
}
