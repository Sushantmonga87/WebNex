import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";

export const pageTitle = "WebNex | Blogs";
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
    "src": "js/wow.js"
  },
  {
    "src": "js/script.js"
  }
];

export default function PageNewsGrid() {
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
            {"Blogs"}
          </li>
          {" "}
        </ul>
        {" "}
        <h1 className={"title"}>
          {"Blog Posts"}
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
  <section className={"news-section-three"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"row"}>
        {" "}
        {" "}
        <div className={"news-block-three col-lg-4 col-md-6 wow fadeInLeft"}>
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
                  {"2 Comments"}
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
        <div className={"news-block-three col-lg-4 col-md-6 wow fadeInLeft"} data-wow-delay={"200ms"}>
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
                  {"2 Comments"}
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
        <div className={"news-block-three col-lg-4 col-md-6 wow fadeInLeft"} data-wow-delay={"300ms"}>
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
                  {"2 Comments"}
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
        <div className={"news-block-three col-lg-4 col-md-6 wow fadeInLeft"} data-wow-delay={"400ms"}>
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
                  {"2 Comments"}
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
        <div className={"news-block-three col-lg-4 col-md-6 wow fadeInLeft"} data-wow-delay={"500ms"}>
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
                  {"2 Comments"}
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
        <div className={"news-block-three col-lg-4 col-md-6 wow fadeInLeft"} data-wow-delay={"600ms"}>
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
                  {"2 Comments"}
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
    </>
  );
}
