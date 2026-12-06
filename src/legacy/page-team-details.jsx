import SiteHeader from "../components/SiteHeader.jsx";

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
  },
  {
    "src": "js/jquery.validate.min.js"
  },
  {
    "src": "js/jquery.form.min.js"
  },
  {
    "code": "\r\n\t(function($) {\r\n\t\t$(\"#contact_form\").validate({\r\n\t\t\tsubmitHandler: function(form) {\r\n\t\t\t\tvar form_btn = $(form).find('button[type=\"submit\"]');\r\n\t\t\t\tvar form_result_div = '#form-result';\r\n\t\t\t\t$(form_result_div).remove();\r\n\t\t\t\tform_btn.before('<div id=\"form-result\" class=\"alert alert-success\" role=\"alert\" style=\"display: none;\"></div>');\r\n\t\t\t\tvar form_btn_old_msg = form_btn.html();\r\n\t\t\t\tform_btn.html(form_btn.prop('disabled', true).data(\"loading-text\"));\r\n\t\t\t\t$(form).ajaxSubmit({\r\n\t\t\t\t\tdataType:  'json',\r\n\t\t\t\t\tsuccess: function(data) {\r\n\t\t\t\t\t\tif( data.status == 'true' ) {\r\n\t\t\t\t\t\t\t$(form).find('.form-control').val('');\r\n\t\t\t\t\t\t}\r\n\t\t\t\t\t\tform_btn.prop('disabled', false).html(form_btn_old_msg);\r\n\t\t\t\t\t\t$(form_result_div).html(data.message).fadeIn('slow');\r\n\t\t\t\t\t\tsetTimeout(function(){ $(form_result_div).fadeOut('slow') }, 6000);\r\n\t\t\t\t\t}\r\n\t\t\t\t});\r\n\t\t\t}\r\n\t\t});\r\n\t})(jQuery);\r\n"
  }
];

export default function PagePageTeamDetails() {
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
            {"Team Details"}
          </li>
          {" "}
        </ul>
        {" "}
        <h1 className={"title"}>
          {"Team Details"}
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
  <section className={"team-details"}>
    {" "}
    <div className={"container pb-100"}>
      {" "}
      <div className={"team-details__top pb-70"}>
        {" "}
        <div className={"row"}>
          {" "}
          <div className={"col-xl-6 col-lg-6"}>
            {" "}
            <div className={"team-details__top-left"}>
              {" "}
              <div className={"team-details__top-img"}>
                {" "}
                <img src={"images/resource/team-details.jpg"} alt={""} />
                {" "}
                <div className={"team-details__big-text"}></div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className={"col-xl-6 col-lg-6"}>
            {" "}
            <div className={"team-details__top-right"}>
              {" "}
              <div className={"team-details__top-content"}>
                {" "}
                <h3 className={"team-details__top-name"}>
                  {"Aleesha Brown"}
                </h3>
                {" "}
                <p className={"team-details__top-title"}>
                  {"Managing Director & CEO"}
                </p>
                {" "}
                <p className={"team-details__top-text-1"}>
                  {"I help my clients stand out and they help me grow."}
                </p>
                {" "}
                <div className={"team-details-contact mb-30"}>
                  {" "}
                  <h5 className={"mb-0"}>
                    {"Email Address"}
                  </h5>
                  {" "}
                  <div className={""}>
                    <span>
                      {"needhelp@yourdomain.com"}
                    </span>
                  </div>
                  {" "}
                </div>
                {" "}
                <div className={"team-details-contact mb-30"}>
                  {" "}
                  <h5 className={"mb-0"}>
                    {"Phone Number"}
                  </h5>
                  {" "}
                  <div className={""}>
                    <span>
                      {"+012-3456-789"}
                    </span>
                  </div>
                  {" "}
                </div>
                {" "}
                <div className={"team-details-contact"}>
                  {" "}
                  <h5 className={"mb-0"}>
                    {"Web Address"}
                  </h5>
                  {" "}
                  <div className={""}>
                    <span>
                      {"www.yourdomain.com"}
                    </span>
                  </div>
                  {" "}
                </div>
                {" "}
                <div className={"team-details__social"}>
                  {" "}
                  <a href={"#"}>
                    <i className={"fab fa-twitter"}></i>
                  </a>
                  {" "}
                  <a href={"#"}>
                    <i className={"fab fa-facebook"}></i>
                  </a>
                  {" "}
                  <a href={"#"}>
                    <i className={"fab fa-pinterest-p"}></i>
                  </a>
                  {" "}
                  <a href={"#"}>
                    <i className={"fab fa-instagram"}></i>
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
      <div className={"team-details__bottom pt-100"}>
        {" "}
        <div className={"row"}>
          {" "}
          <div className={"col-xl-6 col-lg-6"}>
            {" "}
            <div className={"team-details__bottom-left"}>
              {" "}
              <h4 className={"team-details__bottom-left-title"}>
                {"Personal Experience"}
              </h4>
              {" "}
              <p className={"team-details__bottom-left-text"}>
                {"From strategy and design to development and ongoing support, we create digital solutions that help your business work smarter and grow online."}
              </p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className={"col-xl-6 col-lg-6"}>
            {" "}
            <div className={"team-details__bottom-right"}>
              {" "}
              <div className={"team-details__progress"}>
                {" "}
                <div className={"team-details__progress-single"}>
                  {" "}
                  <h4 className={"team-details__progress-title"}>
                    {"Tecnology"}
                  </h4>
                  {" "}
                  <div className={"bar"}>
                    {" "}
                    <div className={"bar-inner count-bar"} data-percent={"90%"}>
                      {" "}
                      <div className={"count-text"}>
                        {"90%"}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className={"team-details__progress-single"}>
                  {" "}
                  <h4 className={"team-details__progress-title"}>
                    {"Marketing"}
                  </h4>
                  {" "}
                  <div className={"bar"}>
                    {" "}
                    <div className={"bar-inner count-bar"} data-percent={"80%"}>
                      {" "}
                      <div className={"count-text"}>
                        {"80%"}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className={"team-details__progress-single"}>
                  {" "}
                  <h4 className={"team-details__progress-title"}>
                    {"Business"}
                  </h4>
                  {" "}
                  <div className={"bar marb-0"}>
                    {" "}
                    <div className={"bar-inner count-bar"} data-percent={"75%"}>
                      {" "}
                      <div className={"count-text"}>
                        {"75%"}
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
    </div>
    {" "}
  </section>
  {" "}
  {" "}
  {" "}
  <section className={"team-contact-form"}>
    {" "}
    <div className={"container pb-100"}>
      {" "}
      <div className={"sec-title text-center"}>
        {" "}
        <span className={"sub-title"}>
          {"Contact With Us Now"}
        </span>
        {" "}
        <h2 className={"section-title__title"}>
          {"Feel Free to Write Our "}
          <br />
          {" Tecnology Experts"}
        </h2>
        {" "}
      </div>
      {" "}
      <div className={"row justify-content-center"}>
        {" "}
        <div className={"col-lg-8"}>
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
              <textarea name={"form_message"} className={"form-control required"} rows={"5"} placeholder={"Enter Message"}></textarea>
              {" "}
            </div>
            {" "}
            <div className={"mb-3 text-center"}>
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
      {" "}
    </>
  );
}
