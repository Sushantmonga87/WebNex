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
    "src": "js/wow.js"
  },
  {
    "src": "js/appear.js"
  },
  {
    "src": "js/script.js"
  }
];

export default function PagePagePricing() {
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
            {"Pricing"}
          </li>
          {" "}
        </ul>
        {" "}
        <h1 className={"title"}>
          {"Pricing"}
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
  <section className={"pricing-section"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"row"}>
        {" "}
        {" "}
        <div className={"pricing-block col-lg-4 col-md-6 wow fadeInLeft"} data-wow-delay={"400ms"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"upper-box"}>
              {" "}
              <h4 className={"title"}>
                {"Business Plan"}
              </h4>
              {" "}
              <div className={"text"}>
                {"Holds in these matters this principle."}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <a href={"/pricing"}>
                  <img src={"images/resource/pricev3-3.jpg"} alt={""} />
                </a>
              </figure>
              {" "}
              <h2 className={"title"}>
                <span>
                  {"$"}
                </span>
                {"1399"}
                <small>
                  {".00"}
                </small>
              </h2>
              {" "}
            </div>
            {" "}
            <div className={"pricing-list"}>
              {" "}
              <ul className={"price"}>
                {" "}
                <li>
                  <i className={"fa-solid fa-square-check"}></i>
                  {"12 Hours Access"}
                </li>
                {" "}
                <li>
                  <i className={"fa-solid fa-square-check"}></i>
                  {"Digital Strategy"}
                </li>
                {" "}
                <li>
                  <i className={"fa-solid fa-square-check"}></i>
                  {"Financial Access..."}
                </li>
                {" "}
                <li>
                  <i className={"fa-solid fa-square-check"}></i>
                  {"Meeting Room$2/Per Hour "}
                </li>
                {" "}
              </ul>
              {" "}
              <div className={"d-grid"}>
                {" "}
                <a href={"/pricing"} className={"theme-btn"}>
                  {"Choose Your Plan"}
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
        <div className={"pricing-block col-lg-4 col-md-6 wow fadeInUp"} data-wow-delay={"400ms"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"upper-box"}>
              {" "}
              <h4 className={"title"}>
                {"Premium Plan"}
              </h4>
              {" "}
              <div className={"text"}>
                {"Enjoy a pleasure that has annoying."}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <a href={"/pricing"}>
                  <img src={"images/resource/pricev3-2.jpg"} alt={""} />
                </a>
              </figure>
              {" "}
              <h2 className={"title"}>
                <span>
                  {"$"}
                </span>
                {"1499"}
                <small>
                  {".00"}
                </small>
              </h2>
              {" "}
            </div>
            {" "}
            <div className={"pricing-list"}>
              {" "}
              <ul className={"price"}>
                {" "}
                <li>
                  <i className={"fa-solid fa-square-check"}></i>
                  {"12 Hours Access"}
                </li>
                {" "}
                <li>
                  <i className={"fa-solid fa-square-check"}></i>
                  {"Digital Strategy"}
                </li>
                {" "}
                <li>
                  <i className={"fa-solid fa-square-check"}></i>
                  {"Financial Access..."}
                </li>
                {" "}
                <li>
                  <i className={"fa-solid fa-square-check"}></i>
                  {"Meeting Room$2/Per Hour "}
                </li>
                {" "}
              </ul>
              {" "}
              <div className={"d-grid"}>
                {" "}
                <a href={"/pricing"} className={"theme-btn"}>
                  {"Choose Your Plan"}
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
        <div className={"pricing-block col-lg-4 col-md-6 wow fadeInRight"} data-wow-delay={"400ms"}>
          {" "}
          <div className={"inner-box"}>
            {" "}
            <div className={"upper-box"}>
              {" "}
              <h4 className={"title"}>
                {"Basic Plan"}
              </h4>
              {" "}
              <div className={"text"}>
                {"Holds in these matters this principle."}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"image-box"}>
              {" "}
              <figure className={"image overlay-anim"}>
                <a href={"/pricing"}>
                  <img src={"images/resource/pricev3-1.jpg"} alt={""} />
                </a>
              </figure>
              {" "}
              <h2 className={"title"}>
                <span>
                  {"$"}
                </span>
                {"1599"}
                <small>
                  {".00"}
                </small>
              </h2>
              {" "}
            </div>
            {" "}
            <div className={"pricing-list"}>
              {" "}
              <ul className={"price"}>
                {" "}
                <li>
                  <i className={"fa-solid fa-square-check"}></i>
                  {"12 Hours Access"}
                </li>
                {" "}
                <li>
                  <i className={"fa-solid fa-square-check"}></i>
                  {"Digital Strategy"}
                </li>
                {" "}
                <li>
                  <i className={"fa-solid fa-square-check"}></i>
                  {"Financial Access..."}
                </li>
                {" "}
                <li>
                  <i className={"fa-solid fa-square-check"}></i>
                  {"Meeting Room$2/Per Hour "}
                </li>
                {" "}
              </ul>
              {" "}
              <div className={"d-grid"}>
                {" "}
                <a href={"/pricing"} className={"theme-btn"}>
                  {"Choose Your Plan"}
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
