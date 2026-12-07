import { useState } from "react";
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
];

export default function PagePageTeamDetails() {
  const [result, setResult] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const memberId = new URLSearchParams(window.location.search).get("member");
  const member = memberId
    ? teamMembers.find((teamMember) => teamMember.id === memberId)
    : teamMembers[0];

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", "9d0d0ba0-4134-48dc-9bee-487287053488");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to send your message. Please try again.");
      }

      form.reset();
      setResult({ success: true, message: "Your message has been sent successfully." });
    } catch (error) {
      setResult({
        success: false,
        message: error.message || "Unable to send your message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
          <form
            id={"team-contact-form"}
            name={"team-contact-form"}
            className={""}
            onSubmit={onSubmit}
            onReset={() => setResult(null)}
          >
            {" "}
            <div className={"row"}>
              {" "}
              <div className={"col-sm-6"}>
                {" "}
                <div className={"mb-3"}>
                  {" "}
                  <input name={"name"} className={"form-control"} type={"text"} placeholder={"Enter Name"} required />
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className={"col-sm-6"}>
                {" "}
                <div className={"mb-3"}>
                  {" "}
                  <input name={"email"} className={"form-control required email"} type={"email"} placeholder={"Enter Email"} required />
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
                  <input name={"subject"} className={"form-control required"} type={"text"} placeholder={"Enter Subject"} required />
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className={"col-sm-6"}>
                {" "}
                <div className={"mb-3"}>
                  {" "}
                  <input name={"phone"} className={"form-control"} type={"tel"} placeholder={"Enter Phone"} />
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"mb-3"}>
              {" "}
              <textarea name={"message"} className={"form-control required"} rows={"5"} placeholder={"Enter Message"} required></textarea>
              {" "}
            </div>
            {" "}
            <div className={"mb-3 text-center"}>
              {" "}
              <input name={"botcheck"} className={"form-control"} type={"checkbox"} style={{ display: "none" }} tabIndex={-1} autoComplete={"off"} />
              {" "}
              <button type={"submit"} className={"theme-btn btn-style-one"} disabled={isSubmitting}>
                <span className={"btn-title"}>
                  {isSubmitting ? "Sending..." : "Send message"}
                </span>
              </button>
              {" "}
              <button type={"reset"} className={"theme-btn btn-style-one"} disabled={isSubmitting}>
                <span className={"btn-title"}>
                  {"Reset"}
                </span>
              </button>
              {" "}
            </div>
            {result && (
              <p
                className={`alert ${result.success ? "alert-success" : "alert-danger"} mt-3`}
                role={result.success ? "status" : "alert"}
                aria-live={result.success ? "polite" : "assertive"}
              >
                {result.message}
              </p>
            )}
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
