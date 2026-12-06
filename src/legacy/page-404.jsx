import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";

export const pageTitle = "WebNex - Web Development & Digital Marketing";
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
    "src": "js/jquery-ui.js"
  },
  {
    "src": "js/wow.js"
  },
  {
    "src": "js/appear.js"
  },
  {
    "src": "js/select2.min.js"
  },
  {
    "src": "js/swiper.min.js"
  },
  {
    "src": "js/owl.js"
  },
  {
    "src": "js/script.js"
  }
];

export default function PagePage404() {
  return (
    <>
      {" "}
      <div className={"preloader"}></div>
      {" "}
      <div className={"page-wrapper"}>
  <SiteHeader />
  {" "}
  {" "}
  <section className={""}>
    {" "}
    <div className={"auto-container pt-120 pb-70"}>
      {" "}
      <div className={"row"}>
        {" "}
        <div className={"col-xl-12"}>
          {" "}
          <div className={"error-page__inner"}>
            {" "}
            <div className={"error-page__title-box"}>
              {" "}
              <img src={"images/resource/404.jpg"} alt={""} />
              {" "}
              <h3 className={"error-page__sub-title"}>
                {"Page not found!"}
              </h3>
              {" "}
            </div>
            {" "}
            <p className={"error-page__text"}>
              {"Sorry we can't find that page! The page you are looking "}
              <br />
              {" for\r\n\t\t\t\t\t\t\twas never existed."}
            </p>
            {" "}
            <form className={"error-page__form"}>
              {" "}
              <div className={"error-page__form-input"}>
                {" "}
                <input type={"search"} placeholder={"Search here"} />
                {" "}
                <button type={"submit"}>
                  <i className={"lnr lnr-icon-magnifier"}></i>
                </button>
                {" "}
              </div>
              {" "}
            </form>
            {" "}
            <a href={"/"} className={"theme-btn btn-style-one shop-now"}>
              <span className={"btn-title"}>
                {"Back to Home"}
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
  </section>
  <SiteFooter />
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
