import SiteHeader from "../components/SiteHeader.jsx";

export const pageTitle = "WebNex - Web Development & Digital Marketing | Home Page 04 Single";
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
    "src": "js/progress-bar.js"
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

export default function PageIndex4Singe() {
  return (
    <>
      {" "}
      {" "}
      <div className={"page-wrapper"}>
  {" "}
  {" "}
  <SiteHeader />
  {" "}
  {" "}
  {" "}
  <section id={"home"} className={"banner-section-four"}>
    {" "}
    <div className={"banner-slider"}>
      {" "}
      <div className={"banner-slide"}>
        {" "}
        <img src={"images/banner/banner-4.jpg"} alt={""} />
        {" "}
        <div className={"outer-box"}>
          {" "}
          <div className={"auto-container"}>
            {" "}
            <div className={"content-box"}>
              {" "}
              <span className={"sub-title"} data-animation-in={"fadeInLeft"} data-delay-in={"0.1"}>
                {"Solutions for your businesses"}
              </span>
              {" "}
              <h1 data-animation-in={"fadeInLeft"} data-delay-in={"0.2"}>
                {"Smart Web "}
                <br />
                {"Design Agency"}
              </h1>
              {" "}
              <a href={"/page-about"} data-animation-in={"fadeInUp"} data-delay-in={"0.4"} className={"theme-btn"}>
                {"Discover More"}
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
  <section id={"services"} className={"services-section-six"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"sec-title-two light text-center"}>
        {" "}
        <h2>
          {"Digital services built around your goals"}
          <br />
          {"for your business"}
        </h2>
        {" "}
      </div>
      {" "}
      <div className={"row"}>
        {" "}
        {" "}
        <div className={"service-block col-lg-4 col-md-6 wow fadeInUp"} data-wow-delay={"400ms"}>
          {" "}
          <div className={"inner-box at-home4"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image"}>
                <img src={"images/resource/servicev1-1.jpg"} alt={""} />
              </figure>
              {" "}
              <div className={"icon-box"}>
                {" "}
                <img src={"images/resource/roller.png"} alt={""} />
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <h4 className={"title"}>
                <a href={"/page-service-details"}>
                  {"SEO & Digital Marketing"}
                </a>
              </h4>
              {" "}
              <div className={"text"}>
                {" Tailored solutions that combine strategy, thoughtful design, reliable technology, and ongoing support."}
              </div>
              {" "}
              <a href={"/page-service-details"} className={"view-more"}>
                {"view more"}
                <i className={"fa fa-arrow-right"}></i>
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"service-block col-lg-4 col-md-6 wow fadeInUp"} data-wow-delay={"600ms"}>
          {" "}
          <div className={"inner-box at-home4"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image"}>
                <img src={"images/resource/servicev1-2.jpg"} alt={""} />
              </figure>
              {" "}
              <div className={"icon-box"}>
                {" "}
                <img src={"images/resource/roller-2.png"} alt={""} />
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <h4 className={"title"}>
                <a href={"/page-service-details"}>
                  {"Web Application Development"}
                </a>
              </h4>
              {" "}
              <div className={"text"}>
                {" Tailored solutions that combine strategy, thoughtful design, reliable technology, and ongoing support."}
              </div>
              {" "}
              <a href={"/page-service-details"} className={"view-more"}>
                {"view more"}
                <i className={"fa fa-arrow-right"}></i>
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"service-block col-lg-4 col-md-6 wow fadeInUp"} data-wow-delay={"800ms"}>
          {" "}
          <div className={"inner-box at-home4"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image"}>
                <img src={"images/resource/servicev1-3.jpg"} alt={""} />
              </figure>
              {" "}
              <div className={"icon-box"}>
                {" "}
                <img src={"images/resource/roller-3.png"} alt={""} />
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <h4 className={"title"}>
                <a href={"/page-service-details"}>
                  {"Website Development"}
                </a>
              </h4>
              {" "}
              <div className={"text"}>
                {" Tailored solutions that combine strategy, thoughtful design, reliable technology, and ongoing support."}
              </div>
              {" "}
              <a href={"/page-service-details"} className={"view-more"}>
                {"view more"}
                <i className={"fa fa-arrow-right"}></i>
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
  <section id={"about"} className={"about-section-four pt-0"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"row"}>
        {" "}
        {" "}
        <div className={"image-column col-lg-6"}>
          {" "}
          <div className={"row"}>
            {" "}
            <div className={"col-7"}>
              {" "}
              <div className={"image-box"}>
                {" "}
                <figure className={"image overlay-anim"}>
                  <img src={"images/resource/aboutv4-1.jpg"} alt={""} />
                </figure>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"col-5"}>
              {" "}
              <div className={"inner-column"}>
                {" "}
                <div className={"exp-box"}>
                  {" "}
                  <div className={"icon-box"}>
                    <img src={"images/resource/exp-img.png"} alt={""} />
                  </div>
                  {" "}
                  <h6 className={"title"}>
                    {"SEO & Digital Marketing"}
                  </h6>
                  {" "}
                </div>
                {" "}
                <div className={"image-box-two"}>
                  {" "}
                  <figure className={"image overlay-anim"}>
                    <img src={"images/resource/aboutv4-3.jpg"} alt={""} />
                  </figure>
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
        <div className={"content-column col-lg-6"}>
          {" "}
          <div className={"inner-column"}>
            {" "}
            <div className={"sec-title"}>
              {" "}
              <h2 className={"title"}>
                {"We build digital solutions that move your business forward"}
              </h2>
              {" "}
              <div className={"text"}>
                {"From strategy and design to development and ongoing support, we create digital solutions that help your business work smarter and grow online."}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"row"}>
              {" "}
              {" "}
              <div className={"about-block-four col-md-6"}>
                {" "}
                <div className={"inner-box"}>
                  {" "}
                  <div className={"image-box"}>
                    <img src={"images/resource/setting.png"} alt={""} />
                  </div>
                  {" "}
                  <h6 className={"title"}>
                    {"Best user interfaces"}
                  </h6>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className={"about-block-four col-md-6"}>
                {" "}
                <div className={"inner-box"}>
                  {" "}
                  <div className={"image-box"}>
                    <img src={"images/resource/setting-2.png"} alt={""} />
                  </div>
                  {" "}
                  <h6 className={"title"}>
                    {"Quality web design"}
                  </h6>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <ul className={"about-list"}>
              {" "}
              <li>
                <i className={"fa-regular fa-circle-check"}></i>
                {"Refresing to get such a personal touch."}
              </li>
              {" "}
              <li>
                <i className={"fa-regular fa-circle-check"}></i>
                {"Duis aute irure dolor in reprehenderit in voluptate."}
              </li>
              {" "}
              <li>
                <i className={"fa-regular fa-circle-check"}></i>
                {"Velit esse cillum dolore eu fugiat nulla pariatur."}
              </li>
              {" "}
            </ul>
            {" "}
            <a href={"/page-about"} className={"theme-btn"}>
              {"Dicover More"}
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
  </section>
  {" "}
  {" "}
  {" "}
  <section className={"fun-fact-section-four"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"outer-box"}>
        {" "}
        <div className={"row"}>
          {" "}
          {" "}
          <div className={"fun-fact-block-four col-lg-3 col-sm-6"}>
            {" "}
            <div className={"inner-box"}>
              {" "}
              <div className={"icon-box"}>
                {" "}
                <img src={"images/resource/hand1-1.png"} alt={""} />
                {" "}
              </div>
              {" "}
              <div className={"content-box"}>
                {" "}
                <span>
                  {"01"}
                </span>
                {" "}
                <small>
                  {"projects"}
                </small>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"fun-fact-block-four col-lg-3 col-sm-6"}>
            {" "}
            <div className={"inner-box"}>
              {" "}
              <div className={"icon-box"}>
                {" "}
                <img src={"images/resource/hand1-2.png"} alt={""} />
                {" "}
              </div>
              {" "}
              <div className={"content-box"}>
                {" "}
                <span>
                  {"02"}
                </span>
                {" "}
                <small>
                  {"Offices"}
                </small>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"fun-fact-block-four col-lg-3 col-sm-6"}>
            {" "}
            <div className={"inner-box"}>
              {" "}
              <div className={"icon-box"}>
                {" "}
                <img src={"images/resource/hand1-3.png"} alt={""} />
                {" "}
              </div>
              {" "}
              <div className={"content-box"}>
                {" "}
                <span>
                  {"03"}
                </span>
                {" "}
                <small>
                  {"Products"}
                </small>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"fun-fact-block-four col-lg-3 col-sm-6"}>
            {" "}
            <div className={"inner-box"}>
              {" "}
              <div className={"icon-box"}>
                {" "}
                <img src={"images/resource/hand1-4.png"} alt={""} />
                {" "}
              </div>
              {" "}
              <div className={"content-box"}>
                {" "}
                <span>
                  {"04"}
                </span>
                {" "}
                <small>
                  {"Members"}
                </small>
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
  <section className={"video-section"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"outer-box"}>
        {" "}
        <div className={"sec-title-two light text-center"}>
          {" "}
          <h2>
            {"Digital services built around your goals"}
            <br />
            {"for your business"}
          </h2>
          {" "}
        </div>
        {" "}
        <div className={"btn-box"}>
          {" "}
          <a href={"https://www.youtube.com/watch?v=Fvae8nxzVz4"} className={"play-now lightbox-image"} data-fancybox={"gallery"} data-caption={""}>
            <i className={"fa fa-play"} aria-hidden={"true"}></i>
            <span className={"ripple"}></span>
          </a>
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
  <section className={"faqs-section-three pb-0"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"row"}>
        {" "}
        {" "}
        <div className={"content-column col-lg-6"}>
          {" "}
          <div className={"inner-column"}>
            {" "}
            <div className={"sec-title-two"}>
              {" "}
              <h2>
                {"Provides Innovative Web Solution"}
              </h2>
              {" "}
            </div>
            {" "}
            <ul className={"list"}>
              {" "}
              <li>
                <i className={"fa-regular fa-circle-check"}></i>
                {"Marketing Strategy"}
              </li>
              {" "}
              <li>
                <i className={"fa-regular fa-circle-check"}></i>
                {"Digital Marketing"}
              </li>
              {" "}
            </ul>
            {" "}
            <div className={"skills"}>
              {" "}
              {" "}
              <div className={"skill-item"}>
                {" "}
                <div className={"skill-header"}>
                  {" "}
                  <h4 className={"skill-title"}>
                    {"Digital Strategy"}
                  </h4>
                  {" "}
                </div>
                {" "}
                {" "}
                <div className={"skill-bar"}>
                  {" "}
                  <div className={"bar-inner"}>
                    {" "}
                    <div className={"bar progress-line"} data-width={"93"}>
                      {" "}
                      <div className={"skill-percentage"}>
                        {" "}
                        <div className={"count-box"}>
                          <span className={"count-text"} data-speed={"3000"} data-stop={"93"}>
                            {"0"}
                          </span>
                          {"%"}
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
            <div className={"skills"}>
              {" "}
              {" "}
              <div className={"skill-item"}>
                {" "}
                <div className={"skill-header"}>
                  {" "}
                  <h4 className={"skill-title"}>
                    {"Modern Finance"}
                  </h4>
                  {" "}
                </div>
                {" "}
                {" "}
                <div className={"skill-bar"}>
                  {" "}
                  <div className={"bar-inner"}>
                    {" "}
                    <div className={"bar progress-line"} data-width={"68"}>
                      {" "}
                      <div className={"skill-percentage"}>
                        {" "}
                        <div className={"count-box"}>
                          <span className={"count-text"} data-speed={"3000"} data-stop={"68"}>
                            {"0"}
                          </span>
                          {"%"}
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
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"faq-column col-lg-6 wow fadeInUp"} data-wow-delay={"400ms"}>
          {" "}
          <div className={"inner-column"}>
            {" "}
            <ul className={"accordion-box wow fadeInRight"}>
              {" "}
              {" "}
              <li className={"accordion block"}>
                {" "}
                <div className={"acc-btn"}>
                  {"What are some common types of IT solutions?"}
                  <div className={"icon fa fa-plus"}></div>
                </div>
                {" "}
                <div className={"acc-content"}>
                  {" "}
                  <div className={"content"}>
                    {" "}
                    <div className={"text"}>
                      {"From strategy and design to development and ongoing support, we create digital solutions that help your business work smarter and grow online."}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </li>
              {" "}
              {" "}
              <li className={"accordion block"}>
                {" "}
                <div className={"acc-btn"}>
                  {"How can I choose the right IT solution for my business?"}
                  <div className={"icon fa fa-plus"}></div>
                </div>
                {" "}
                <div className={"acc-content"}>
                  {" "}
                  <div className={"content"}>
                    {" "}
                    <div className={"text"}>
                      {"From strategy and design to development and ongoing support, we create digital solutions that help your business work smarter and grow online."}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </li>
              {" "}
              {" "}
              <li className={"accordion block active-tab"}>
                {" "}
                <div className={"acc-btn active"}>
                  {"How can IT solutions improve business performance?"}
                  <div className={"icon fa fa-plus"}></div>
                </div>
                {" "}
                <div className={"acc-content current"}>
                  {" "}
                  <div className={"content"}>
                    {" "}
                    <div className={"text"}>
                      {"From strategy and design to development and ongoing support, we create digital solutions that help your business work smarter and grow online."}
                    </div>
                    {" "}
                  </div>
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
  <section id={"projects"} className={"project-section"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"sec-title-two"}>
        {" "}
        <h2>
          {"Our Latest Working "}
          <br />
          {"Showcase"}
        </h2>
        {" "}
      </div>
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
              <div className={"image-box"}>
                {" "}
                <figure className={"image overlay-anim"}>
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
          <div className={"project-block col-lg-3 col-md-6 wow fadeInUp"} data-wow-delay={"400ms"}>
            {" "}
            <div className={"inner-box"}>
              {" "}
              <div className={"image-box"}>
                {" "}
                <figure className={"image overlay-anim"}>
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
          <div className={"project-block col-lg-3 col-md-6 wow fadeInUp"} data-wow-delay={"600ms"}>
            {" "}
            <div className={"inner-box"}>
              {" "}
              <div className={"image-box"}>
                {" "}
                <figure className={"image overlay-anim"}>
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
          <div className={"project-block col-lg-3 col-md-6 wow fadeInUp"} data-wow-delay={"800ms"}>
            {" "}
            <div className={"inner-box"}>
              {" "}
              <div className={"image-box"}>
                {" "}
                <figure className={"image overlay-anim"}>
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
              <div className={"image-box"}>
                {" "}
                <figure className={"image overlay-anim"}>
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
          <div className={"project-block col-lg-3 col-md-6 wow fadeInUp"} data-wow-delay={"400ms"}>
            {" "}
            <div className={"inner-box"}>
              {" "}
              <div className={"image-box"}>
                {" "}
                <figure className={"image overlay-anim"}>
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
          <div className={"project-block col-lg-3 col-md-6 wow fadeInUp"} data-wow-delay={"600ms"}>
            {" "}
            <div className={"inner-box"}>
              {" "}
              <div className={"image-box"}>
                {" "}
                <figure className={"image overlay-anim"}>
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
          <div className={"project-block col-lg-3 col-md-6 wow fadeInUp"} data-wow-delay={"800ms"}>
            {" "}
            <div className={"inner-box"}>
              {" "}
              <div className={"image-box"}>
                {" "}
                <figure className={"image overlay-anim"}>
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
  <section className={"process-section pt-0"}>
    {" "}
    <div className={"inner-container"}>
      {" "}
      <div className={"sec-title-two text-center"}>
        {" "}
        <h2>
          {"Work Process Design "}
          <br />
          {"in 3 Simple Steps"}
        </h2>
        {" "}
      </div>
      {" "}
      <div className={"row"}>
        {" "}
        {" "}
        <div className={"process-block col-lg-4 col-md-6 col-sm-12"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"icon-box"}>
              <img src={"images/resource/bolb.png"} alt={""} />
            </div>
            {" "}
            <h4 className={"title"}>
              {"Share Your Concept"}
            </h4>
            {" "}
            <div className={"text"}>
              {"We create clear, reliable digital experiences for businesses ready to grow."}
            </div>
            {" "}
            <span className={"count"}>
              {"01"}
            </span>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"process-block col-lg-4 col-md-6 col-sm-12"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"icon-box"}>
              <img src={"images/resource/bolb-2.png"} alt={""} />
            </div>
            {" "}
            <h4 className={"title"}>
              {"Let’s Start Development"}
            </h4>
            {" "}
            <div className={"text"}>
              {"We create clear, reliable digital experiences for businesses ready to grow."}
            </div>
            {" "}
            <span className={"count"}>
              {"02"}
            </span>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"process-block col-lg-4 col-md-6 col-sm-12"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"icon-box"}>
              <img src={"images/resource/bolb-3.png"} alt={""} />
            </div>
            {" "}
            <h4 className={"title"}>
              {"Ready to Launch"}
            </h4>
            {" "}
            <div className={"text"}>
              {"We create clear, reliable digital experiences for businesses ready to grow."}
            </div>
            {" "}
            <span className={"count"}>
              {"03"}
            </span>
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
  <section id={"news"} className={"news-section-three pt-0"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"sec-title text-center"}>
        {" "}
        <h2>
          {"Blogs & insights"}
        </h2>
        {" "}
      </div>
      {" "}
      <div className={"row"}>
        {" "}
        {" "}
        <div className={"news-block-three col-lg-4 col-md-6 col-sm-12 wow fadeInLeft"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <a href={"/news-details"}>
                  <img src={"images/resource/news2-1.jpg"} alt={""} />
                </a>
              </figure>
              {" "}
              <div className={"outer-box"}>
                {" "}
                <div className={"date"}>
                  {" "}
                  <h4 className={"title"}>
                    {"10"}
                  </h4>
                  {" "}
                  <span>
                    {"April, 2023"}
                  </span>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <ul className={"post-info"}>
                {" "}
                <li>
                  {"By admin"}
                </li>
                {" "}
                <li>
                  {"2  Comments"}
                </li>
                {" "}
              </ul>
              {" "}
              <h4 className={"title"}>
                <a href={"/news-details"}>
                  {"Five ways that can develop your business website"}
                </a>
              </h4>
              {" "}
              <a href={"/news-details"} className={"btn"}>
                <span className={"btn-title"}>
                  {"Read More "}
                  <i className={"fa fa-arrow-right-long"}></i>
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
        <div className={"news-block-three col-lg-4 col-md-6 col-sm-12 wow fadeInLeft"} data-wow-delay={"400ms"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <a href={"/news-details"}>
                  <img src={"images/resource/news2-2.jpg"} alt={""} />
                </a>
              </figure>
              {" "}
              <div className={"outer-box"}>
                {" "}
                <div className={"date"}>
                  {" "}
                  <h4 className={"title"}>
                    {"20"}
                  </h4>
                  {" "}
                  <span>
                    {"April, 2023"}
                  </span>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <ul className={"post-info"}>
                {" "}
                <li>
                  {"By admin"}
                </li>
                {" "}
                <li>
                  {"2  Comments"}
                </li>
                {" "}
              </ul>
              {" "}
              <h4 className={"title"}>
                <a href={"/news-details"}>
                  {"Five ways that can develop your business website"}
                </a>
              </h4>
              {" "}
              <a href={"/news-details"} className={"btn"}>
                <span className={"btn-title"}>
                  {"Read More "}
                  <i className={"fa fa-arrow-right-long"}></i>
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
        <div className={"news-block-three col-lg-4 col-md-6 col-sm-12 wow fadeInLeft"} data-wow-delay={"600ms"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <a href={"/news-details"}>
                  <img src={"images/resource/news2-3.jpg"} alt={""} />
                </a>
              </figure>
              {" "}
              <div className={"outer-box"}>
                {" "}
                <div className={"date"}>
                  {" "}
                  <h4 className={"title"}>
                    {"30"}
                  </h4>
                  {" "}
                  <span>
                    {"April, 2023"}
                  </span>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <ul className={"post-info"}>
                {" "}
                <li>
                  {"By admin"}
                </li>
                {" "}
                <li>
                  {"2  Comments"}
                </li>
                {" "}
              </ul>
              {" "}
              <h4 className={"title"}>
                <a href={"/news-details"}>
                  {"Five ways that can develop your business website"}
                </a>
              </h4>
              {" "}
              <a href={"/news-details"} className={"btn"}>
                <span className={"btn-title"}>
                  {"Read More "}
                  <i className={"fa fa-arrow-right-long"}></i>
                </span>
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
  <section id={"contact"} className={"contact-details"}>
    {" "}
    <div className={"container pt-0 pb-80"}>
      {" "}
      <div className={"row"}>
        {" "}
        <div className={"col-xl-7 col-lg-6"}>
          {" "}
          <div className={"sec-title"}>
            {" "}
            <span className={"sub-title"}>
              {"Send us email"}
            </span>
            {" "}
            <h2>
              {"Feel free to write"}
            </h2>
            {" "}
          </div>
          {" "}
          {" "}
          <form id={"contact_form"} name={"contact_form"} className={""} action={"includes/sendmail.php"} method={"post"}>
            {" "}
            <div className={"row"}>
              {" "}
              <div className={"col-sm-6"}>
                {" "}
                <div className={"mb-3"}>
                  {" "}
                  <input name={"form_name"} className={"form-control"} type={"text"} placeholder={"Enter Name"} />
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className={"col-sm-6"}>
                {" "}
                <div className={"mb-3"}>
                  {" "}
                  <input name={"form_email"} className={"form-control required email"} type={"email"} placeholder={"Enter Email"} />
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"row"}>
              {" "}
              <div className={"col-sm-6"}>
                {" "}
                <div className={"mb-3"}>
                  {" "}
                  <input name={"form_subject"} className={"form-control required"} type={"text"} placeholder={"Enter Subject"} />
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className={"col-sm-6"}>
                {" "}
                <div className={"mb-3"}>
                  {" "}
                  <input name={"form_phone"} className={"form-control"} type={"text"} placeholder={"Enter Phone"} />
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"mb-3"}>
              {" "}
              <textarea name={"form_message"} className={"form-control required"} rows={"7"} placeholder={"Enter Message"}></textarea>
              {" "}
            </div>
            {" "}
            <div className={"mb-5"}>
              {" "}
              <input name={"form_botcheck"} className={"form-control"} type={"hidden"} defaultValue={""} />
              {" "}
              <button type={"submit"} className={"theme-btn btn-style-one"} data-loading-text={"Please wait..."}>
                <span className={"btn-title"}>
                  {"Send message"}
                </span>
              </button>
              {" "}
              <button type={"reset"} className={"theme-btn btn-style-one"}>
                <span className={"btn-title"}>
                  {"Reset"}
                </span>
              </button>
              {" "}
            </div>
            {" "}
          </form>
          {" "}
          {" "}
        </div>
        {" "}
        <div className={"col-xl-5 col-lg-6"}>
          {" "}
          <div className={"contact-details__right"}>
            {" "}
            <div className={"sec-title"}>
              {" "}
              <span className={"sub-title"}>
                {"Need any help?"}
              </span>
              {" "}
              <h2>
                {"Get in touch with us"}
              </h2>
              {" "}
              <div className={"text"}>
                {"From strategy and design to development and ongoing support, we create digital solutions that help your business work smarter and grow online."}
              </div>
              {" "}
            </div>
            {" "}
            <ul className={"list-unstyled contact-details__info"}>
              {" "}
              <li>
                {" "}
                <div className={"icon bg-theme-color2"}>
                  {" "}
                  <span className={"lnr-icon-phone-plus"}></span>
                  {" "}
                </div>
                {" "}
                <div className={"text"}>
                  {" "}
                  <h6>
                    {"Have any question?"}
                  </h6>
                  {" "}
                  <a href={"tel:980089850"}>
                    <span>
                      {"Free"}
                    </span>
                    {" +92 (020)-9850"}
                  </a>
                  {" "}
                </div>
                {" "}
              </li>
              {" "}
              <li>
                {" "}
                <div className={"icon"}>
                  {" "}
                  <span className={"lnr-icon-envelope1"}></span>
                  {" "}
                </div>
                {" "}
                <div className={"text"}>
                  {" "}
                  <h6>
                    {"Write email"}
                  </h6>
                  {" "}
                  <a href={"mailto:needhelp@company.com"}>
                    {"needhelp@kodesolution.com"}
                  </a>
                  {" "}
                </div>
                {" "}
              </li>
              {" "}
              <li>
                {" "}
                <div className={"icon"}>
                  {" "}
                  <span className={"lnr-icon-location"}></span>
                  {" "}
                </div>
                {" "}
                <div className={"text"}>
                  {" "}
                  <h6>
                    {"Visit anytime"}
                  </h6>
                  {" "}
                  <span>
                    {"66 broklyn golden street. New York"}
                  </span>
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
  <section className={"map-section"}>
    {" "}
    <div className={"goole-iframe"}>
      {" "}
      <iframe src={"https://maps.google.com/maps?width=100%25&height=600&hl=en&q=1%20Grafton%20Street,%20Dublin,%20Ireland+(My%20Business%20Name)&t=&z=14&ie=UTF8&iwloc=B&output=embed"}>
        {" "}
      </iframe>
      {" "}
    </div>
    {" "}
    <div className={"map-content"}>
      {" "}
      <div className={"auto-container"}>
        {" "}
        <div className={"content-box"}>
          {" "}
          <div className={"text"}>
            {"66 Road Broklyn Street, 600 New York, USA"}
          </div>
          {" "}
          <ul className={"content-list"}>
            {" "}
            <li>
              <i className={"fa-solid fa-envelope"}></i>
              {"needhelp@company.com"}
            </li>
            {" "}
            <li>
              <i className={"fa-solid fa-phone"}></i>
              {"+92 (666) 888 0000"}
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
  </section>
  {" "}
  {" "}
  {" "}
  <section className={"clients-section-five"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      {" "}
      <ul className={"clients-carousel"}>
        {" "}
        <li className={"client-block-five"}>
          {" "}
          <a href={"#"}>
            <img src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-five"}>
          {" "}
          <a href={"#"}>
            <img src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-five"}>
          {" "}
          <a href={"#"}>
            <img src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-five"}>
          {" "}
          <a href={"#"}>
            <img src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-five"}>
          {" "}
          <a href={"#"}>
            <img src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-five"}>
          {" "}
          <a href={"#"}>
            <img src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-five"}>
          {" "}
          <a href={"#"}>
            <img src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-five"}>
          {" "}
          <a href={"#"}>
            <img src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-five"}>
          {" "}
          <a href={"#"}>
            <img src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
        <li className={"client-block-five"}>
          {" "}
          <a href={"#"}>
            <img src={"images/clients/1-1.png"} alt={""} />
          </a>
          {" "}
        </li>
        {" "}
      </ul>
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
                  {"york. United states of"}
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
      {" "}
    </>
  );
}
