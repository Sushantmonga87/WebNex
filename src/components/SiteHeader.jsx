export default function SiteHeader() {
  return (
<header className={"main-header header-style-three v1"}>
    {" "}
    <div className={"header-top"}>
      {" "}
      <div className={"inner-container"}>
        {" "}
        <div className={"inner-box"}>
          {" "}
          <div className={"top-left"}>
            {" "}
            <ul>
              {" "}
              <li>
                <i className={"fa fa-envelope"}></i>
                {"needhelp@company.com"}
              </li>
              {" "}
              <li>
                <i className={"fa fa-location"}></i>
                {"88 Broklyn Golden Street. New York"}
              </li>
              {" "}
            </ul>
            {" "}
          </div>
          {" "}
          <div className={"top-right"}>
            {" "}
            <ul className={"social-links"}>
              {" "}
              <li>
                <a href={"#"} title={""}>
                  {"Login"}
                </a>
              </li>
              {" "}
              <li>
                <a href={"#"} title={""}>
                  {"Faq’s"}
                </a>
              </li>
              {" "}
              <li>
                <a href={"#"} title={""}>
                  {"Contact"}
                </a>
              </li>
              {" "}
            </ul>
            {" "}
            <ul className={"social-list-one"}>
              {" "}
              <li>
                <a href={"#"}>
                  <i className={"fab fa-twitter"}></i>
                </a>
              </li>
              {" "}
              <li>
                <a href={"#"}>
                  <i className={"fab fa-facebook"}></i>
                </a>
              </li>
              {" "}
              <li>
                <a href={"#"}>
                  <i className={"fab fa-pinterest-p"}></i>
                </a>
              </li>
              {" "}
              <li>
                <a href={"#"}>
                  <i className={"fab fa-instagram"}></i>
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
    </div>
    {" "}
    <div className={"header-lower"}>
      {" "}
      <div className={"inner-container"}>
        {" "}
        {" "}
        <div className={"main-box"}>
          {" "}
          <div className={"logo-box"}>
            {" "}
            <div className={"logo"}>
              <a href={"/"} className={"site-brand"}>
                <picture className={"site-brand-mark"}>
                  <source media={"(max-width: 767.98px)"} srcSet={"images/Bold%20Orange%20Loop%20Logo.webp"} />
                  <img src={"images/Bold%20White%20Loop%20Logo%20on%20Black.webp"} alt={""} />
                </picture>
                <span className={"site-brand-name"}>WebNex</span>
              </a>
            </div>
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"nav-outer"}>
            {" "}
            <nav className={"nav main-menu"}>
              {" "}
              <ul className={"navigation"}>
                <li><a href={"/"}>Home</a></li>
                <li><a href={"/page-about"}>About</a></li>
                <li><a href={"/page-projects"}>Projects</a></li>
                <li><a href={"/page-services"}>Services</a></li>
                <li><a href={"/news-grid"}>Blogs</a></li>
              </ul>
              {" "}
            </nav>
            {" "}
            {" "}
          </div>
          {" "}
          <div className={"outer-box"}>
            {" "}
            <div className={"search-btn"}>
              {" "}
              <a href={"#"} className={"search"}>
                <i className={"flaticon-search-3"}></i>
              </a>
              {" "}
            </div>
            {" "}
            <div className={"btn"}>
              {" "}
              <a href={"/page-contact"} className={"theme-btn"}>
                {"Contact Us"}
              </a>
              {" "}
            </div>
            {" "}
            <div className={"mobile-nav-toggler"}>
              {" "}
              <i className={"fa fa-bars"}></i>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
      </div>
      {" "}
    </div>
    {" "}
    <div className={"mobile-menu"}>
      {" "}
      <div className={"menu-backdrop"}></div>
      {" "}
      {" "}
      <nav className={"menu-box"}>
        {" "}
        <div className={"upper-box"}>
          {" "}
          <div className={"nav-logo"}>
            <a href={"/"} className={"site-brand"}>
              <img className={"site-brand-mark"} src={"images/Bold%20White%20Loop%20Logo%20on%20Black.webp"} alt={""} />
              <span className={"site-brand-name"}>WebNex</span>
            </a>
          </div>
          {" "}
          <div className={"close-btn"}>
            <i className={"icon fa fa-times"}></i>
          </div>
          {" "}
        </div>
        {" "}
        <ul className={"navigation clearfix"}>
          {" "}
          {" "}
        </ul>
        {" "}
        <ul className={"contact-list-one"}>
          {" "}
          <li>
            {" "}
            {" "}
            <div className={"contact-info-box"}>
              {" "}
              <i className={"icon lnr-icon-phone-handset"}></i>
              {" "}
              <span className={"title"}>
                {"Call Now"}
              </span>
              {" "}
              <a href={"tel:+92880098670"}>
                {"+92 (8800) - 98670"}
              </a>
              {" "}
            </div>
            {" "}
          </li>
          {" "}
          <li>
            {" "}
            {" "}
            <div className={"contact-info-box"}>
              {" "}
              <span className={"icon lnr-icon-envelope1"}></span>
              {" "}
              <span className={"title"}>
                {"Send Email"}
              </span>
              {" "}
              <a href={"mailto:help@company.com"}>
                {"help@company.com"}
              </a>
              {" "}
            </div>
            {" "}
          </li>
          {" "}
          <li>
            {" "}
            {" "}
            <div className={"contact-info-box"}>
              {" "}
              <span className={"icon lnr-icon-clock"}></span>
              {" "}
              <span className={"title"}>
                {"Send Email"}
              </span>
              {" Mon - Sat 8:00 - 6:30, Sunday - CLOSED "}
            </div>
            {" "}
          </li>
          {" "}
        </ul>
        {" "}
        <ul className={"social-links"}>
          {" "}
          <li>
            <a href={"#"}>
              <i className={"fab fa-twitter"}></i>
            </a>
          </li>
          {" "}
          <li>
            <a href={"#"}>
              <i className={"fab fa-facebook-f"}></i>
            </a>
          </li>
          {" "}
          <li>
            <a href={"#"}>
              <i className={"fab fa-pinterest"}></i>
            </a>
          </li>
          {" "}
          <li>
            <a href={"#"}>
              <i className={"fab fa-instagram"}></i>
            </a>
          </li>
          {" "}
        </ul>
        {" "}
      </nav>
      {" "}
    </div>
    {" "}
    {" "}
    {" "}
    <div className={"search-popup"}>
      {" "}
      <span className={"search-back-drop"}></span>
      {" "}
      <button className={"close-search"}>
        <span className={"fa fa-times"}></span>
      </button>
      {" "}
      <div className={"search-inner"}>
        {" "}
        <form method={"post"} action={"index.html"}>
          {" "}
          <div className={"form-group"}>
            {" "}
            <input type={"search"} name={"search-field"} defaultValue={""} placeholder={"Search..."} required={true} />
            {" "}
            <button type={"submit"}>
              <i className={"fa fa-search"}></i>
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
    {" "}
    {" "}
    <div className={"sticky-header"}>
      {" "}
      <div className={"auto-container"}>
        {" "}
        <div className={"inner-container"}>
          {" "}
          {" "}
          <div className={"logo"}>
            {" "}
            <a href={"/"} className={"site-brand"} title={""}>
              <img className={"site-brand-mark"} src={"images/Bold%20Orange%20Loop%20Logo.webp"} alt={""} />
              <span className={"site-brand-name"}>WebNex</span>
            </a>
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"nav-outer"}>
            {" "}
            {" "}
            <nav className={"main-menu"}>
              {" "}
              <div className={"navbar-collapse show collapse clearfix"}>
                {" "}
                <ul className={"navigation clearfix"}>
                  {" "}
                  {" "}
                </ul>
                {" "}
              </div>
              {" "}
            </nav>
            {" "}
            {" "}
            {" "}
            <div className={"mobile-nav-toggler"}>
              {" "}
              <i className={"fa fa-bars"}></i>
              {" "}
            </div>
            <a href={"/page-contact"} className={"sticky-contact-btn"}>
              {"Contact Us"}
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
  </header>
  );
}
