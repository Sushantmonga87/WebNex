import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";

export const pageTitle = "WebNex | Contact";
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

export default function PagePageContact() {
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
            {"Contact"}
          </li>
          {" "}
        </ul>
        {" "}
        <h1 className={"title"}>
          {"Contact Us"}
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
  <section className={"contact-details"}>
    {" "}
    <div className={"container "}>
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
                  <a href={"tel:9206226635"}>
                    <span>
                      {"Free"}
                    </span>
                    {" 9206226635"}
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
                  <a href={"mailto:work.webnex@gmail.com"}>
                    {"work.webnex@gmail.com"}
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
                    {"Sector 127, Mohali, India"}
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
    <iframe className={"map w-100"} src={"https://maps.google.com/maps?width=100%25&height=600&hl=en&q=Sector%20127%2C%20Mohali%2C%20India&t=&z=14&ie=UTF8&iwloc=B&output=embed"}></iframe>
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
      {" "}
    </>
  );
}
