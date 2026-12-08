import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import TeamMemberCards from "../components/TeamMemberCards.jsx";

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
                <a href={"/about"}>
                  <img src={"images/resource/about4-1.jpg"} alt={""} />
                </a>
              </figure>
              {" "}
              <figure className={"image-2 overlay-anim"}>
                <a href={"/about"}>
                  <img src={"images/resource/about4-2.png"} alt={""} />
                </a>
              </figure>
              {" "}
              <div className={"exp-box bounce-y"}>
                {" "}
                <figure className={"image"}>
                  <a href={"/about"}>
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
              <a href={"/about"} className={"theme-btn"}>
                {"Discover More"}
              </a>
              {" "}
              <div className={"auther-info"}>
                {" "}
                <figure className={"image"}>
                  <a href={"/about"}>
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
              <a href={"/service-details"} className={"view-more"}>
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
              <a href={"/service-details"} className={"view-more"}>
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
              <a href={"/service-details"} className={"view-more"}>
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
              <a href={"/service-details"} className={"view-more"}>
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
      <div className={"text-center mt-4"}>
        <a href={"/services"} className={"theme-btn"}>{"View all services"}</a>
      </div>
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
  <section className={"team-section-three about-team-section"}>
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
        <TeamMemberCards />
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
      {" "}
      {" "}
    </>
  );
}
