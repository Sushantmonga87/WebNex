import SiteHeader from "../components/SiteHeader.jsx";

export const pageTitle = "WebNex | Blog Article";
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
    "code": "\r\n\t(function($) {\r\n\t\t$(\"#contact_form\").validate({\r\n\t\t\tsubmitHandler: function(form) {\r\n\t\t\t\tvar form_btn = $(form).find('button[type=\"submit\"]');\r\n\t\t\t\tvar form_result_div = '#form-result';\r\n\t\t\t\t$(form_result_div).remove();\r\n\t\t\t\tform_btn.before('<div id=\"form-result\" class=\"alert alert-success\" role=\"alert\" style=\"display: none;\"></div>');\r\n\t\t\t\tvar form_btn_old_msg = form_btn.html();\r\n\t\t\t\tform_btn.html(form_btn.prop('disabled', true).data(\"loading-text\"));\r\n\t\t\t\t$(form).ajaxSubmit({\r\n\t\t\t\t\tdataType: 'json',\r\n\t\t\t\t\tsuccess: function(data) {\r\n\t\t\t\t\t\tif (data.status == 'true') {\r\n\t\t\t\t\t\t\t$(form).find('.form-control').val('');\r\n\t\t\t\t\t\t}\r\n\t\t\t\t\t\tform_btn.prop('disabled', false).html(form_btn_old_msg);\r\n\t\t\t\t\t\t$(form_result_div).html(data.message).fadeIn('slow');\r\n\t\t\t\t\t\tsetTimeout(function() { $(form_result_div).fadeOut('slow') }, 6000);\r\n\t\t\t\t\t}\r\n\t\t\t\t});\r\n\t\t\t}\r\n\t\t});\r\n\t})(jQuery);\r\n"
  }
];

export default function PageNewsDetails() {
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
          {"Blog Article"}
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
  <section className={"blog-details"}>
    {" "}
    <div className={"container"}>
      {" "}
      <div className={"row"}>
        {" "}
        <div className={"col-xl-8 col-lg-7"}>
          {" "}
          <div className={"blog-details__left"}>
            {" "}
            <div className={"blog-details__img"}>
              {" "}
              <img src={"images/resource/news-details.jpg"} alt={""} />
              {" "}
              <div className={"blog-details__date"}>
                {" "}
                <span className={"day"}>
                  {"28"}
                </span>
                {" "}
                <span className={"month"}>
                  {"Aug"}
                </span>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"blog-details__content"}>
              {" "}
              <ul className={"list-unstyled blog-details__meta"}>
                {" "}
                <li>
                  <a href={"/news-details"}>
                    <i className={"fas fa-user-circle"}></i>
                    {" Admin"}
                  </a>
                  {" "}
                </li>
                {" "}
                <li>
                  <a href={"/news-details"}>
                    <i className={"fas fa-comments"}></i>
                    {" 02\r\n\t\t\t\t\t\t\t\t\t\t\tComments"}
                  </a>
                  {" "}
                </li>
                {" "}
              </ul>
              {" "}
              <h3 className={"blog-details__title"}>
                {"Delivering the best web design agency"}
              </h3>
              {" "}
              <p className={"blog-details__text-2"}>
                {"Mauris non dignissim purus, ac commodo diam. Donec sit\r\n\t\t\t\t\t\t\t\t\tamet lacinia nulla. Aliquam quis purus in justo pulvinar tempor. Aliquam tellus\r\n\t\t\t\t\t\t\t\t\tnulla, sollicitudin at euismod nec, feugiat at nisi. Quisque vitae odio nec lacus\r\n\t\t\t\t\t\t\t\t\tinterdum tempus. Phasellus a rhoncus erat. Vivamus vel eros vitae est aliquet\r\n\t\t\t\t\t\t\t\t\tpellentesque vitae et nunc. Sed vitae leo vitae nisl pellentesque semper.\r\n\t\t\t\t\t\t\t\t"}
              </p>
              {" "}
              <p className={"blog-details__text-2"}>
                {"Mauris non dignissim purus, ac commodo diam. Donec sit\r\n\t\t\t\t\t\t\t\t\tamet lacinia nulla. Aliquam quis purus in justo pulvinar tempor. Aliquam tellus\r\n\t\t\t\t\t\t\t\t\tnulla, sollicitudin at euismod nec, feugiat at nisi. Quisque vitae odio nec lacus\r\n\t\t\t\t\t\t\t\t\tinterdum tempus. Phasellus a rhoncus erat. Vivamus vel eros vitae est aliquet\r\n\t\t\t\t\t\t\t\t\tpellentesque vitae et nunc. Sed vitae leo vitae nisl pellentesque semper.\r\n\t\t\t\t\t\t\t\t"}
              </p>
              {" "}
              <p className={"blog-details__text-2"}>
                {"Mauris non dignissim purus, ac commodo diam. Donec sit\r\n\t\t\t\t\t\t\t\t\tamet lacinia nulla. Aliquam quis purus in justo pulvinar tempor. Aliquam tellus\r\n\t\t\t\t\t\t\t\t\tnulla, sollicitudin at euismod nec, feugiat at nisi. Quisque vitae odio nec lacus\r\n\t\t\t\t\t\t\t\t\tinterdum tempus. Phasellus a rhoncus erat. Vivamus vel eros vitae est aliquet\r\n\t\t\t\t\t\t\t\t\tpellentesque vitae et nunc. Sed vitae leo vitae nisl pellentesque semper.\r\n\t\t\t\t\t\t\t\t"}
              </p>
              {" "}
            </div>
            {" "}
            <div className={"blog-details__bottom"}>
              {" "}
              <p className={"blog-details__tags"}>
                {" "}
                <span>
                  {"Tags"}
                </span>
                {" "}
                <a href={"/news-details"}>
                  {"Business"}
                </a>
                {" "}
                <a href={"/news-details"}>
                  {"Agency"}
                </a>
                {" "}
              </p>
              {" "}
              <div className={"blog-details__social-list"}>
                {" "}
                <a href={"/news-details"}>
                  <i className={"fab fa-twitter"}></i>
                </a>
                {" "}
                <a href={"/news-details"}>
                  <i className={"fab fa-facebook"}></i>
                </a>
                {" "}
                <a href={"/news-details"}>
                  <i className={"fab fa-pinterest-p"}></i>
                </a>
                {" "}
                <a href={"/news-details"}>
                  <i className={"fab fa-instagram"}></i>
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"nav-links"}>
              {" "}
              <div className={"prev"}>
                {" "}
                <a href={"/news-details"} rel={"prev"}>
                  {"Bring to the table win-win survival strategies"}
                </a>
                {" "}
              </div>
              {" "}
              <div className={"next"}>
                {" "}
                <a href={"/news-details"} rel={"next"}>
                  {"How to lead a healthy & well-balanced life"}
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"comment-one"}>
              {" "}
              <h3 className={"comment-one__title"}>
                {"2 Comments"}
              </h3>
              {" "}
              <div className={"comment-one__single"}>
                {" "}
                <div className={"comment-one__image"}>
                  {" "}
                  <img src={"images/resource/testi2-1.png"} alt={""} />
                  {" "}
                </div>
                {" "}
                <div className={"comment-one__content"}>
                  {" "}
                  <h3>
                    {"Kevin Martin"}
                  </h3>
                  {" "}
                  <p>
                    {"Mauris non dignissim purus, ac commodo diam. Donec sit amet lacinia nulla.\r\n\t\t\t\t\t\t\t\t\t\t\tAliquam quis purus in justo pulvinar tempor. Aliquam tellus nulla,\r\n\t\t\t\t\t\t\t\t\t\t\tsollicitudin at euismod.\r\n\t\t\t\t\t\t\t\t\t\t"}
                  </p>
                  {" "}
                  <a href={"/news-details"} className={"comment-one__btn"}>
                    <span className={"btn-title"}>
                      {"Reply"}
                    </span>
                  </a>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className={"comment-one__single"}>
                {" "}
                <div className={"comment-one__image"}>
                  {" "}
                  <img src={"images/resource/testi2-2.png"} alt={""} />
                  {" "}
                </div>
                {" "}
                <div className={"comment-one__content"}>
                  {" "}
                  <h3>
                    {"Sarah Albert"}
                  </h3>
                  {" "}
                  <p>
                    {"Mauris non dignissim purus, ac commodo diam. Donec sit amet lacinia nulla.\r\n\t\t\t\t\t\t\t\t\t\t\tAliquam quis purus in justo pulvinar tempor. Aliquam tellus nulla,\r\n\t\t\t\t\t\t\t\t\t\t\tsollicitudin at euismod.\r\n\t\t\t\t\t\t\t\t\t\t"}
                  </p>
                  {" "}
                  <a href={"/news-details"} className={"comment-one__btn"}>
                    <span className={"btn-title"}>
                      {"Reply"}
                    </span>
                  </a>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className={"comment-form"}>
                {" "}
                <h3 className={"comment-form__title"}>
                  {"Leave a Comment"}
                </h3>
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
                  <div className={"mb-3"}>
                    {" "}
                    <textarea name={"form_message"} className={"form-control required"} rows={"5"} placeholder={"Enter Message"}></textarea>
                    {" "}
                  </div>
                  {" "}
                  <div className={"mb-3"}>
                    {" "}
                    <input name={"form_botcheck"} className={"form-control"} type={"hidden"} defaultValue={""} />
                    {" "}
                    <button type={"submit"} className={"theme-btn btn-style-one"} data-loading-text={"Please wait..."}>
                      <span className={"btn-title"}>
                        {"Submit Comment"}
                      </span>
                    </button>
                    {" "}
                  </div>
                  {" "}
                </form>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className={"col-xl-4 col-lg-5"}>
          {" "}
          <div className={"sidebar"}>
            {" "}
            <div className={"sidebar__single sidebar__search"}>
              {" "}
              <form action={"#"} className={"sidebar__search-form"}>
                {" "}
                <input type={"search"} placeholder={"Search here"} />
                {" "}
                <button type={"submit"}>
                  <i className={"lnr-icon-search"}></i>
                </button>
                {" "}
              </form>
              {" "}
            </div>
            {" "}
            <div className={"sidebar__single sidebar__post"}>
              {" "}
              <h3 className={"sidebar__title"}>
                {"Latest Posts"}
              </h3>
              {" "}
              <ul className={"sidebar__post-list list-unstyled"}>
                {" "}
                <li>
                  {" "}
                  <div className={"sidebar__post-image"}>
                    {" "}
                    <img src={"images/resource/news1-1.jpg"} alt={""} />
                    {" "}
                  </div>
                  {" "}
                  <div className={"sidebar__post-content"}>
                    {" "}
                    <h3>
                      {" "}
                      <span className={"sidebar__post-content-meta"}>
                        <i className={"fas fa-user-circle"}></i>
                        {"Admin"}
                      </span>
                      {" "}
                      <a href={"/news-details"}>
                        {"Top crypto exchange influencers"}
                      </a>
                      {" "}
                    </h3>
                    {" "}
                  </div>
                  {" "}
                </li>
                {" "}
                <li>
                  {" "}
                  <div className={"sidebar__post-image"}>
                    {" "}
                    <img src={"images/resource/news1-2.jpg"} alt={""} />
                    {" "}
                  </div>
                  {" "}
                  <div className={"sidebar__post-content"}>
                    {" "}
                    <h3>
                      {" "}
                      <span className={"sidebar__post-content-meta"}>
                        <i className={"fas fa-user-circle"}></i>
                        {"Admin"}
                      </span>
                      {" "}
                      <a href={"/news-details"}>
                        {"Necessity may give us best virtual court"}
                      </a>
                      {" "}
                    </h3>
                    {" "}
                  </div>
                  {" "}
                </li>
                {" "}
                <li>
                  {" "}
                  <div className={"sidebar__post-image"}>
                    {" "}
                    <img src={"images/resource/news1-3.jpg"} alt={""} />
                    {" "}
                  </div>
                  {" "}
                  <div className={"sidebar__post-content"}>
                    {" "}
                    <h3>
                      {" "}
                      <span className={"sidebar__post-content-meta"}>
                        <i className={"fas fa-user-circle"}></i>
                        {"Admin"}
                      </span>
                      {" "}
                      <a href={"/news-details"}>
                        {"You should know about business plan"}
                      </a>
                      {" "}
                    </h3>
                    {" "}
                  </div>
                  {" "}
                </li>
                {" "}
              </ul>
              {" "}
            </div>
            {" "}
            <div className={"sidebar__single sidebar__category"}>
              {" "}
              <h3 className={"sidebar__title"}>
                {"Categories"}
              </h3>
              {" "}
              <ul className={"sidebar__category-list list-unstyled"}>
                {" "}
                <li>
                  <a href={"/news-details"}>
                    {"Business"}
                    <span className={"icon-right-arrow"}></span>
                  </a>
                  {" "}
                </li>
                {" "}
                <li className={"active"}>
                  <a href={"/news-details"}>
                    {"Digital Agency"}
                    <span className={"icon-right-arrow"}></span>
                  </a>
                </li>
                {" "}
                <li>
                  <a href={"/news-details"}>
                    {"Introductions"}
                    <span className={"icon-right-arrow"}></span>
                  </a>
                  {" "}
                </li>
                {" "}
                <li>
                  <a href={"/news-details"}>
                    {"Digital tools that help businesses grow"}
                    <span className={"icon-right-arrow"}></span>
                  </a>
                  {" "}
                </li>
                {" "}
                <li>
                  <a href={"/news-details"}>
                    {"Parallax Effects"}
                    <span className={"icon-right-arrow"}></span>
                  </a>
                  {" "}
                </li>
                {" "}
                <li>
                  <a href={"/news-details"}>
                    {"Web Development"}
                    <span className={"icon-right-arrow"}></span>
                  </a>
                  {" "}
                </li>
                {" "}
              </ul>
              {" "}
            </div>
            {" "}
            <div className={"sidebar__single sidebar__tags"}>
              {" "}
              <h3 className={"sidebar__title"}>
                {"Tags"}
              </h3>
              {" "}
              <div className={"sidebar__tags-list"}>
                {" "}
                <a href={"#"}>
                  {"Consulting"}
                </a>
                {" "}
                <a href={"#"}>
                  {"Agency"}
                </a>
                {" "}
                <a href={"#"}>
                  {"Business"}
                </a>
                {" "}
                <a href={"#"}>
                  {"Digital"}
                </a>
                {" "}
                <a href={"#"}>
                  {"Experience"}
                </a>
                {" "}
                <a href={"#"}>
                  {"Technology"}
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"sidebar__single sidebar__comments"}>
              {" "}
              <h3 className={"sidebar__title"}>
                {"Recent Comments"}
              </h3>
              {" "}
              <ul className={"sidebar__comments-list list-unstyled"}>
                {" "}
                <li>
                  {" "}
                  <div className={"sidebar__comments-icon"}>
                    {" "}
                    <i className={"fas fa-comments"}></i>
                    {" "}
                  </div>
                  {" "}
                  <div className={"sidebar__comments-text-box"}>
                    {" "}
                    <p>
                      {"A wordpress commenter on "}
                      <br />
                      {"\r\n\t\t\t\t\t\t\t\t\t\t\t\tlaunch new mobile app\r\n\t\t\t\t\t\t\t\t\t\t\t"}
                    </p>
                    {" "}
                  </div>
                  {" "}
                </li>
                {" "}
                <li>
                  {" "}
                  <div className={"sidebar__comments-icon"}>
                    {" "}
                    <i className={"fas fa-comments"}></i>
                    {" "}
                  </div>
                  {" "}
                  <div className={"sidebar__comments-text-box"}>
                    {" "}
                    <p>
                      {" "}
                      <span>
                        {"John Doe"}
                      </span>
                      {" on template:"}
                    </p>
                    {" "}
                    <h5>
                      {"comments"}
                    </h5>
                    {" "}
                  </div>
                  {" "}
                </li>
                {" "}
                <li>
                  {" "}
                  <div className={"sidebar__comments-icon"}>
                    {" "}
                    <i className={"fas fa-comments"}></i>
                    {" "}
                  </div>
                  {" "}
                  <div className={"sidebar__comments-text-box"}>
                    {" "}
                    <p>
                      {"A wordpress commenter on "}
                      <br />
                      {"\r\n\t\t\t\t\t\t\t\t\t\t\t\tlaunch new mobile app\r\n\t\t\t\t\t\t\t\t\t\t\t"}
                    </p>
                    {" "}
                  </div>
                  {" "}
                </li>
                {" "}
                <li>
                  {" "}
                  <div className={"sidebar__comments-icon"}>
                    {" "}
                    <i className={"fas fa-comments"}></i>
                    {" "}
                  </div>
                  {" "}
                  <div className={"sidebar__comments-text-box"}>
                    {" "}
                    <p>
                      {" "}
                      <span>
                        {"John Doe"}
                      </span>
                      {" on template:"}
                    </p>
                    {" "}
                    <h5>
                      {"comments"}
                    </h5>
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
