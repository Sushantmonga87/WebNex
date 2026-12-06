import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";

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
                    <a href={"/project-details"}>
                      {"App integration"}
                    </a>
                  </h4>
                  {" "}
                  <a href={"/project-details"} className={"arrow-btn"}>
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
                    <a href={"/project-details"}>
                      {"App integration"}
                    </a>
                  </h4>
                  {" "}
                  <a href={"/project-details"} className={"arrow-btn"}>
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
                    <a href={"/project-details"}>
                      {"App integration"}
                    </a>
                  </h4>
                  {" "}
                  <a href={"/project-details"} className={"arrow-btn"}>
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
                    <a href={"/project-details"}>
                      {"App integration"}
                    </a>
                  </h4>
                  {" "}
                  <a href={"/project-details"} className={"arrow-btn"}>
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
                    <a href={"/project-details"}>
                      {"App integration"}
                    </a>
                  </h4>
                  {" "}
                  <a href={"/project-details"} className={"arrow-btn"}>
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
                    <a href={"/project-details"}>
                      {"App integration"}
                    </a>
                  </h4>
                  {" "}
                  <a href={"/project-details"} className={"arrow-btn"}>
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
                    <a href={"/project-details"}>
                      {"App integration"}
                    </a>
                  </h4>
                  {" "}
                  <a href={"/project-details"} className={"arrow-btn"}>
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
                    <a href={"/project-details"}>
                      {"App integration"}
                    </a>
                  </h4>
                  {" "}
                  <a href={"/project-details"} className={"arrow-btn"}>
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
