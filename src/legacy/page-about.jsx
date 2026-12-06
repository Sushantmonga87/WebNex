import SiteHeader from "../components/SiteHeader.jsx";

export const pageTitle = "WebNex | About";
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

export default function PagePageAbout() {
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
            {"About Us"}
          </li>
          {" "}
        </ul>
        {" "}
        <h1 className={"title"}>
          {"About Us"}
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
  <section className={"about-section"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"row"}>
        {" "}
        {" "}
        <div className={"image-column col-lg-6 wow fadeInRight"}>
          {" "}
          <div className={"inner-column"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <a href={"/page-about"}>
                  <img src={"images/resource/about4-1.jpg"} alt={""} />
                </a>
              </figure>
              {" "}
              <figure className={"image-2 overlay-anim"}>
                <a href={"/page-about"}>
                  <img src={"images/resource/about4-2.png"} alt={""} />
                </a>
              </figure>
              {" "}
              <div className={"exp-box bounce-y"}>
                {" "}
                <figure className={"image"}>
                  <a href={"/page-about"}>
                    <img src={"images/resource/icon1-1.png"} alt={""} />
                  </a>
                </figure>
                {" "}
                <h4 className={"title"}>
                  {"10"}
                </h4>
                {" "}
                <span>
                  {"Core services"}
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
        {" "}
        <div className={"content-column col-lg-6 wow fadeInLeft"}>
          {" "}
          <div className={"inner-column"}>
            {" "}
            <h2 className={"title"}>
              {"We build digital solutions that move your business forward"}
            </h2>
            {" "}
            <div className={"text"}>
              {"From strategy and design to development and ongoing support, we create digital solutions that help your business work smarter and grow online."}
            </div>
            {" "}
            <ul className={"about-list"}>
              {" "}
              <li>
                <i className={"fa-solid fa-check"}></i>
                {"Most easy premium web design process"}
              </li>
              {" "}
              <li>
                <i className={"fa-solid fa-check"}></i>
                {"Research & development before starting"}
              </li>
              {" "}
              <li>
                <i className={"fa-solid fa-check"}></i>
                {"Making a quality design ideas"}
              </li>
              {" "}
            </ul>
            {" "}
            <div className={"btn-box"}>
              {" "}
              <a href={"/page-about"} className={"theme-btn"}>
                {"Discover More"}
              </a>
              {" "}
              <div className={"auther-info"}>
                {" "}
                <figure className={"image"}>
                  <a href={"/page-about"}>
                    <img src={"images/resource/auther4-1.png"} alt={""} />
                  </a>
                </figure>
                {" "}
                <div className={"content-box"}>
                  {" "}
                  <h6 className={"title"}>
                    {"WebNex team"}
                  </h6>
                  {" "}
                  <span>
                    {"Strategy & development"}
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
  <section className={"services-section-five pt-0"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"sec-title-two text-center"}>
        {" "}
        <h2>
          {"Digital services designed for growth"}
          <br />
          {"to customer"}
        </h2>
        {" "}
      </div>
      {" "}
      <div className={"row"}>
        {" "}
        {" "}
        <div className={"service-block-five col-lg-3 col-sm-6"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"icon-box"}>
              {" "}
              <figure className={"image"}>
                <img src={"images/resource/service5-1.png"} alt={""} />
              </figure>
              {" "}
              <span>
                {"01"}
              </span>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <h4 className={"title"}>
                {"Website Development"}
              </h4>
              {" "}
              <div className={"text"}>
                {"We combine strategy, thoughtful design, and dependable technology to deliver results."}
              </div>
              {" "}
              <a href={"/page-service-details"} className={"view-more"}>
                <i className={"fa fa-arrow-right"}></i>
                {"view more"}
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"service-block-five col-lg-3 col-sm-6"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"icon-box"}>
              {" "}
              <figure className={"image"}>
                <img src={"images/resource/service5-2.png"} alt={""} />
              </figure>
              {" "}
              <span>
                {"02"}
              </span>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <h4 className={"title"}>
                {"UI/UX Design"}
              </h4>
              {" "}
              <div className={"text"}>
                {"We combine strategy, thoughtful design, and dependable technology to deliver results."}
              </div>
              {" "}
              <a href={"/page-service-details"} className={"view-more"}>
                <i className={"fa fa-arrow-right"}></i>
                {"view more"}
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"service-block-five col-lg-3 col-sm-6"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"icon-box"}>
              {" "}
              <figure className={"image"}>
                <img src={"images/resource/service5-3.png"} alt={""} />
              </figure>
              {" "}
              <span>
                {"03"}
              </span>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <h4 className={"title"}>
                {"SEO & Digital Marketing"}
              </h4>
              {" "}
              <div className={"text"}>
                {"We combine strategy, thoughtful design, and dependable technology to deliver results."}
              </div>
              {" "}
              <a href={"/page-service-details"} className={"view-more"}>
                <i className={"fa fa-arrow-right"}></i>
                {"view more"}
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"service-block-five col-lg-3 col-sm-6"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"icon-box"}>
              {" "}
              <figure className={"image"}>
                <img src={"images/resource/service5-4.png"} alt={""} />
              </figure>
              {" "}
              <span>
                {"04"}
              </span>
              {" "}
            </div>
            {" "}
            <div className={"content-box"}>
              {" "}
              <h4 className={"title"}>
                {"Web Application Development"}
              </h4>
              {" "}
              <div className={"text"}>
                {"We combine strategy, thoughtful design, and dependable technology to deliver results."}
              </div>
              {" "}
              <a href={"/page-service-details"} className={"view-more"}>
                <i className={"fa fa-arrow-right"}></i>
                {"view more"}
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
  <section className={"faqs-section-two"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"row"}>
        {" "}
        {" "}
        <div className={"faq-column col-lg-6 wow fadeInRight"}>
          {" "}
          <div className={"inner-column"}>
            {" "}
            <div className={"sec-title-two light"}>
              {" "}
              <h2>
                {"Need a "}
                <br />
                {"digital partner?"}
              </h2>
              {" "}
            </div>
            {" "}
            <ul className={"accordion-box wow fadeInRight"}>
              {" "}
              {" "}
              <li className={"accordion block active-block"}>
                {" "}
                <div className={"acc-btn active"}>
                  {"Think ahead and boost your business ?\r\n                  "}
                  <div className={"icon fa fa-plus"}></div>
                  {" "}
                </div>
                {" "}
                <div className={"acc-content current"}>
                  {" "}
                  <div className={"content"}>
                    {" "}
                    <div className={"text"}>
                      {"We start by understanding your goals, then design and deliver the right digital solution for your business."}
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
                  {"Need more leads or better results? Let’s build a smarter digital strategy."}
                  <div className={"icon fa fa-plus"}></div>
                  {" "}
                </div>
                {" "}
                <div className={"acc-content"}>
                  {" "}
                  <div className={"content"}>
                    {" "}
                    <div className={"text"}>
                      {"We start by understanding your goals, then design and deliver the right digital solution for your business."}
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
                  {"How to turn visitors into contributors ?\r\n                  "}
                  <div className={"icon fa fa-plus"}></div>
                  {" "}
                </div>
                {" "}
                <div className={"acc-content"}>
                  {" "}
                  <div className={"content"}>
                    {" "}
                    <div className={"text"}>
                      {"We start by understanding your goals, then design and deliver the right digital solution for your business."}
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
                  {"Which Services are Required to Build a Website?\r\n                  "}
                  <div className={"icon fa fa-plus"}></div>
                  {" "}
                </div>
                {" "}
                <div className={"acc-content"}>
                  {" "}
                  <div className={"content"}>
                    {" "}
                    <div className={"text"}>
                      {"We start by understanding your goals, then design and deliver the right digital solution for your business."}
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
        {" "}
        <div className={"image-column col-lg-6"}>
          {" "}
          <div className={"inner-column"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image"}>
                <img src={"images/resource/faq2-1.jpg"} alt={""} />
              </figure>
              {" "}
              <div className={"exp-box"}>
                {" "}
                <figure className={"image"}>
                  <img src={"images/resource/iconv2-1.png"} alt={""} />
                </figure>
                {" "}
                <div className={"text"}>
                  {"A trusted partner for web development and digital growth."}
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
  <section className={"team-section-three"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"sec-title-three text-center"}>
        {" "}
        <span className={"sub-title"}>
          {"Meet The Experts"}
        </span>
        {" "}
        <h2>
          {"Meet your digital team"}
        </h2>
        {" "}
      </div>
      {" "}
      <div className={"row"}>
        {" "}
        {" "}
        <div className={"team-block-three col-lg-4 col-md-6 wow fadeInUp"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image"}>
                <a href={"/page-team-details"}>
                  <img src={"images/resource/teamv3-1.jpg"} alt={""} />
                </a>
              </figure>
              {" "}
              <div className={"social-links"}>
                {" "}
                <a href={"#"}>
                  <i className={"fab fa-twitter"}></i>
                </a>
                {" "}
                <a href={"#"}>
                  <i className={"fab fa-facebook-f"}></i>
                </a>
                {" "}
                <a href={"#"}>
                  <i className={"fab fa-google-plus-g"}></i>
                </a>
                {" "}
                <a href={"#"}>
                  <i className={"fa-brands fa-pinterest-p"}></i>
                </a>
                {" "}
                <a href={"#"}>
                  <i className={"fa fa-wifi"}></i>
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"info-box"}>
              {" "}
              <h4 className={"name"}>
                <a href={"/page-team-details"}>
                  {"Ramit Langhua"}
                </a>
              </h4>
              {" "}
              <span className={"designation"}>
                {"Founder"}
              </span>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"team-block-three col-lg-4 col-md-6 wow fadeInUp"} data-wow-delay={"300ms"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image"}>
                <a href={"/page-team-details"}>
                  <img src={"images/resource/teamv3-2.jpg"} alt={""} />
                </a>
              </figure>
              {" "}
              <div className={"social-links"}>
                {" "}
                <a href={"#"}>
                  <i className={"fab fa-twitter"}></i>
                </a>
                {" "}
                <a href={"#"}>
                  <i className={"fab fa-facebook-f"}></i>
                </a>
                {" "}
                <a href={"#"}>
                  <i className={"fab fa-google-plus-g"}></i>
                </a>
                {" "}
                <a href={"#"}>
                  <i className={"fa-brands fa-pinterest-p"}></i>
                </a>
                {" "}
                <a href={"#"}>
                  <i className={"fa fa-wifi"}></i>
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"info-box"}>
              {" "}
              <h4 className={"name"}>
                <a href={"/page-team-details"}>
                  {"Mohan Buwatre"}
                </a>
              </h4>
              {" "}
              <span className={"designation"}>
                {"Developer"}
              </span>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"team-block-three col-lg-4 col-md-6 wow fadeInUp"} data-wow-delay={"600ms"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image"}>
                <a href={"/page-team-details"}>
                  <img src={"images/resource/teamv3-3.jpg"} alt={""} />
                </a>
              </figure>
              {" "}
              <div className={"social-links"}>
                {" "}
                <a href={"#"}>
                  <i className={"fab fa-twitter"}></i>
                </a>
                {" "}
                <a href={"#"}>
                  <i className={"fab fa-facebook-f"}></i>
                </a>
                {" "}
                <a href={"#"}>
                  <i className={"fab fa-google-plus-g"}></i>
                </a>
                {" "}
                <a href={"#"}>
                  <i className={"fa-brands fa-pinterest-p"}></i>
                </a>
                {" "}
                <a href={"#"}>
                  <i className={"fa fa-wifi"}></i>
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"info-box"}>
              {" "}
              <h4 className={"name"}>
                <a href={"/page-team-details"}>
                  {"Alira Sinaghe"}
                </a>
              </h4>
              {" "}
              <span className={"designation"}>
                {"Manager"}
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
