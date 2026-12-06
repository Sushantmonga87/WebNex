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

export default function PagePageTeam() {
  return (
    <>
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
            {"Team"}
          </li>
          {" "}
        </ul>
        {" "}
        <h1 className={"title"}>
          {"Team Grid"}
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
  <section className={"team-section-three"}>
    {" "}
    <div className={"auto-container"}>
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
                <a href={"/team-details"}>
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
                <a href={"/team-details"}>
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
                <a href={"/team-details"}>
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
                <a href={"/team-details"}>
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
                <a href={"/team-details"}>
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
                <a href={"/team-details"}>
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
