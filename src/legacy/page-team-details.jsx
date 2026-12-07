import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import { teamMembers } from "../teamMembers.js";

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
  const memberId = new URLSearchParams(window.location.search).get("member");
  const member = memberId
    ? teamMembers.find((teamMember) => teamMember.id === memberId)
    : teamMembers[0];

  if (!member) {
    return <main className={"legacy-load-error"} role={"alert"}>{"Team member not found."}</main>;
  }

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
        <h1 className={"title"}>{member.name}</h1>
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
              <div className={`team-details__top-img${member.id === "syed-ali-rizvi" ? " team-details__top-img--portrait" : ""}`}>
                {" "}
                <img src={member.image} alt={member.name} />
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
                <h3 className={"team-details__top-name"}>{member.name}</h3>
                {" "}
                <p className={"team-details__top-title"}>
                  {member.designation}
                </p>
                {" "}
                <p className={"team-details__top-text-1"}>
                  {`${member.name} is WebNex's ${member.designation}.`}
                </p>
                {" "}
                {member.email && (
                  <div className={"team-details-contact mb-30"}>
                    {" "}
                    <h5 className={"mb-0"}>
                      {"Email Address"}
                    </h5>
                    {" "}
                    <div className={""}>
                      <a href={`mailto:${member.email}`}>{member.email}</a>
                    </div>
                  </div>
                )}
                {member.portfolio && (
                  <div className={"team-details-contact"}>
                    {" "}
                    <h5 className={"mb-0"}>
                      {"Web Address"}
                    </h5>
                    {" "}
                    <div className={""}>
                      <a href={member.portfolio} target={"_blank"} rel={"noopener noreferrer"}>{member.portfolio}</a>
                    </div>
                  </div>
                )}
                {member.links.length > 0 && (
                  <div className={"team-details__social"}>
                    {member.links.map((link) => (
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        aria-label={`${member.name} ${link.label}`}
                        key={link.label}
                      >
                        <i className={link.icon}></i>
                      </a>
                    ))}
                  </div>
                )}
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
      {" "}
    </>
  );
}
