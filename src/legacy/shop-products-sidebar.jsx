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
    "src": "js/jquery-ui.js"
  },
  {
    "src": "js/mixitup.js"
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

export default function PageShopProductsSidebar() {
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
            {"Products"}
          </li>
          {" "}
        </ul>
        {" "}
        <h1 className={"title"}>
          {"Shop"}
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
  <section className={"featured-products"}>
    {" "}
    <div className={"auto-container"}>
      {" "}
      <div className={"row clearfix"}>
        {" "}
        <div className={"col-lg-3 col-md-12 col-sm-12"}>
          {" "}
          <div className={"shop-sidebar"}>
            {" "}
            <div className={"sidebar-search"}>
              {" "}
              <form action={"shop-products.html"} method={"post"} className={"search-form"}>
                {" "}
                <div className={"form-group"}>
                  {" "}
                  <input type={"search"} name={"search-field"} placeholder={"Search..."} required={true} />
                  {" "}
                  <button>
                    <i className={"lnr lnr-icon-search"}></i>
                  </button>
                  {" "}
                </div>
                {" "}
              </form>
              {" "}
            </div>
            {" "}
            <div className={"sidebar-widget category-widget"}>
              {" "}
              <div className={"widget-title"}>
                {" "}
                <h5 className={"widget-title"}>
                  {"Categories"}
                </h5>
                {" "}
              </div>
              {" "}
              <div className={"widget-content"}>
                {" "}
                <ul className={"category-list clearfix"}>
                  {" "}
                  <li>
                    <a href={"/shop-product-details"}>
                      {"Cloud Solution"}
                    </a>
                  </li>
                  {" "}
                  <li>
                    <a href={"/shop-product-details"}>
                      {"Cyber Data"}
                    </a>
                  </li>
                  {" "}
                  <li>
                    <a href={"/shop-product-details"}>
                      {"SEO & Digital Marketing"}
                    </a>
                  </li>
                  {" "}
                  <li>
                    <a href={"/shop-product-details"}>
                      {"UI/UX Design"}
                    </a>
                  </li>
                  {" "}
                  <li>
                    <a href={"/shop-product-details"}>
                      {"Web Development"}
                    </a>
                  </li>
                  {" "}
                  <li>
                    <a href={"/shop-product-details"}>
                      {"Artifical Intelligence"}
                    </a>
                  </li>
                  {" "}
                </ul>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"sidebar-widget price-filters"}>
              {" "}
              <div className={"widget-title"}>
                {" "}
                <h5 className={"widget-title"}>
                  {"Filter by Price"}
                </h5>
                {" "}
              </div>
              {" "}
              <div className={"range-slider clearfix"}>
                {" "}
                <div className={"price-range-slider"}></div>
                {" "}
                <div className={"clearfix"}>
                  {" "}
                  <p>
                    {"Price:"}
                  </p>
                  {" "}
                  <div className={"title"}></div>
                  {" "}
                  <div className={"input"}>
                    <input type={"text"} className={"property-amount"} name={"field-name"} readOnly={true} />
                  </div>
                  {" "}
                  <input type={"submit"} defaultValue={"Filter"} />
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"sidebar-widget post-widget"}>
              {" "}
              <div className={"widget-title"}>
                {" "}
                <h5 className={"widget-title"}>
                  {"Popular Products"}
                </h5>
                {" "}
              </div>
              {" "}
              <div className={"post-inner"}>
                {" "}
                <div className={"post"}>
                  {" "}
                  <figure className={"post-thumb"}>
                    <a href={"/shop-product-details"}>
                      <img src={"images/resource/products/thumb-1.jpg"} alt={""} />
                    </a>
                  </figure>
                  {" "}
                  <a href={"/shop-product-details"}>
                    {"Best Headset"}
                  </a>
                  {" "}
                  <span className={"price"}>
                    {"$45.00"}
                  </span>
                  {" "}
                </div>
                {" "}
                <div className={"post"}>
                  {" "}
                  <figure className={"post-thumb"}>
                    <a href={"/shop-product-details"}>
                      <img src={"images/resource/products/thumb-2.jpg"} alt={""} />
                    </a>
                  </figure>
                  {" "}
                  <a href={"/shop-product-details"}>
                    {"Quality Battery"}
                  </a>
                  {" "}
                  <span className={"price"}>
                    {"$34.00"}
                  </span>
                  {" "}
                </div>
                {" "}
                <div className={"post"}>
                  {" "}
                  <figure className={"post-thumb"}>
                    <a href={"/shop-product-details"}>
                      <img src={"images/resource/products/thumb-3.jpg"} alt={""} />
                    </a>
                  </figure>
                  {" "}
                  <a href={"/shop-product-details"}>
                    {"Smart Watch"}
                  </a>
                  {" "}
                  <span className={"price"}>
                    {"$29.00"}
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
        <div className={"col-lg-9 col-md-12 col-sm-12 content-side"}>
          {" "}
          {" "}
          <div className={"mixitup-gallery mt-5 mt-lg-0"}>
            {" "}
            {" "}
            <div className={"filters clearfix"}>
              {" "}
              <ul className={"filter-tabs filter-btns clearfix"}>
                {" "}
                <li className={"active filter"} data-role={"button"} data-filter={"all"}>
                  {"All"}
                </li>
                {" "}
                <li className={"filter"} data-role={"button"} data-filter={".dairy"}>
                  {"Cyber"}
                </li>
                {" "}
                <li className={"filter"} data-role={"button"} data-filter={".pantry"}>
                  {"Digital"}
                </li>
                {" "}
                <li className={"filter"} data-role={"button"} data-filter={".meat"}>
                  {"Software"}
                </li>
                {" "}
                <li className={"filter"} data-role={"button"} data-filter={".fruit"}>
                  {"Technology"}
                </li>
                {" "}
                <li className={"filter"} data-role={"button"} data-filter={".vagetables"}>
                  {"Development"}
                </li>
                {" "}
              </ul>
              {" "}
            </div>
            {" "}
            <div className={"filter-list row"}>
              {" "}
              {" "}
              <div className={"product-block all mix pantry fruit col-lg-4 col-md-6 col-sm-12"}>
                {" "}
                <div className={"inner-box"}>
                  {" "}
                  <div className={"image"}>
                    <a href={"/shop-product-details"}>
                      <img src={"images/resource/products/1.jpg"} alt={""} />
                    </a>
                  </div>
                  {" "}
                  <div className={"content"}>
                    {" "}
                    <h4>
                      <a href={"/shop-product-details"}>
                        {"Show Piece"}
                      </a>
                    </h4>
                    {" "}
                    <span className={"price"}>
                      {"$32.00"}
                    </span>
                    {" "}
                    <span className={"rating"}>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                    </span>
                    {" "}
                  </div>
                  {" "}
                  <div className={"icon-box"}>
                    {" "}
                    <a href={"/shop-product-details"} className={"ui-btn like-btn"}>
                      <i className={"fa fa-heart"}></i>
                    </a>
                    {" "}
                    <a href={"/shop-cart"} className={"ui-btn add-to-cart"}>
                      <i className={"fa fa-shopping-cart"}></i>
                    </a>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className={"product-block all mix dairy meat fruit col-lg-4 col-md-6 col-sm-12"}>
                {" "}
                <div className={"inner-box"}>
                  {" "}
                  <div className={"image"}>
                    <a href={"/shop-product-details"}>
                      <img src={"images/resource/products/2.jpg"} alt={""} />
                    </a>
                  </div>
                  {" "}
                  <div className={"content"}>
                    {" "}
                    <h4>
                      <a href={"/shop-product-details"}>
                        {"Leather Belt"}
                      </a>
                    </h4>
                    {" "}
                    <span className={"price"}>
                      {"$52.00"}
                    </span>
                    {" "}
                    <span className={"rating"}>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                    </span>
                    {" "}
                  </div>
                  {" "}
                  <div className={"icon-box"}>
                    {" "}
                    <a href={"/shop-product-details"} className={"ui-btn like-btn"}>
                      <i className={"fa fa-heart"}></i>
                    </a>
                    {" "}
                    <a href={"/shop-cart"} className={"ui-btn add-to-cart"}>
                      <i className={"fa fa-shopping-cart"}></i>
                    </a>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className={"product-block all mix pantry fruit vagetables col-lg-4 col-md-6 col-sm-12"}>
                {" "}
                <div className={"inner-box"}>
                  {" "}
                  <div className={"image"}>
                    <a href={"/shop-product-details"}>
                      <img src={"images/resource/products/3.jpg"} alt={""} />
                    </a>
                  </div>
                  {" "}
                  <div className={"content"}>
                    {" "}
                    <h4>
                      <a href={"/shop-product-details"}>
                        {"Sunglasses"}
                      </a>
                    </h4>
                    {" "}
                    <span className={"price"}>
                      {"$43.00"}
                    </span>
                    {" "}
                    <span className={"rating"}>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                    </span>
                    {" "}
                  </div>
                  {" "}
                  <div className={"icon-box"}>
                    {" "}
                    <a href={"/shop-product-details"} className={"ui-btn like-btn"}>
                      <i className={"fa fa-heart"}></i>
                    </a>
                    {" "}
                    <a href={"/shop-cart"} className={"ui-btn add-to-cart"}>
                      <i className={"fa fa-shopping-cart"}></i>
                    </a>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className={"product-block all mix dairy meat vagetables col-lg-4 col-md-6 col-sm-12"}>
                {" "}
                <div className={"inner-box"}>
                  {" "}
                  <div className={"image"}>
                    <a href={"/shop-product-details"}>
                      <img src={"images/resource/products/4.jpg"} alt={""} />
                    </a>
                  </div>
                  {" "}
                  <div className={"content"}>
                    {" "}
                    <h4>
                      <a href={"/shop-product-details"}>
                        {"Backpack"}
                      </a>
                    </h4>
                    {" "}
                    <span className={"price"}>
                      {"$22.00"}
                    </span>
                    {" "}
                    <span className={"rating"}>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                    </span>
                    {" "}
                  </div>
                  {" "}
                  <div className={"icon-box"}>
                    {" "}
                    <a href={"/shop-product-details"} className={"ui-btn like-btn"}>
                      <i className={"fa fa-heart"}></i>
                    </a>
                    {" "}
                    <a href={"/shop-cart"} className={"ui-btn add-to-cart"}>
                      <i className={"fa fa-shopping-cart"}></i>
                    </a>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className={"product-block all mix pantry meat fruit col-lg-4 col-md-6 col-sm-12"}>
                {" "}
                <div className={"inner-box"}>
                  {" "}
                  <div className={"image"}>
                    <a href={"/shop-product-details"}>
                      <img src={"images/resource/products/5.jpg"} alt={""} />
                    </a>
                  </div>
                  {" "}
                  <div className={"content"}>
                    {" "}
                    <h4>
                      <a href={"/shop-product-details"}>
                        {"Hand Watch"}
                      </a>
                    </h4>
                    {" "}
                    <span className={"price"}>
                      {"$34.00"}
                    </span>
                    {" "}
                    <span className={"rating"}>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                    </span>
                    {" "}
                  </div>
                  {" "}
                  <div className={"icon-box"}>
                    {" "}
                    <a href={"/shop-product-details"} className={"ui-btn like-btn"}>
                      <i className={"fa fa-heart"}></i>
                    </a>
                    {" "}
                    <a href={"/shop-cart"} className={"ui-btn add-to-cart"}>
                      <i className={"fa fa-shopping-cart"}></i>
                    </a>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className={"product-block all mix dairy pantry col-lg-4 col-md-6 col-sm-12"}>
                {" "}
                <div className={"inner-box"}>
                  {" "}
                  <div className={"image"}>
                    <a href={"/shop-product-details"}>
                      <img src={"images/resource/products/6.jpg"} alt={""} />
                    </a>
                  </div>
                  {" "}
                  <div className={"content"}>
                    {" "}
                    <h4>
                      <a href={"/shop-product-details"}>
                        {"Party Bag"}
                      </a>
                    </h4>
                    {" "}
                    <span className={"price"}>
                      {"$52.00"}
                    </span>
                    {" "}
                    <span className={"rating"}>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                    </span>
                    {" "}
                  </div>
                  {" "}
                  <div className={"icon-box"}>
                    {" "}
                    <a href={"/shop-product-details"} className={"ui-btn like-btn"}>
                      <i className={"fa fa-heart"}></i>
                    </a>
                    {" "}
                    <a href={"/shop-cart"} className={"ui-btn add-to-cart"}>
                      <i className={"fa fa-shopping-cart"}></i>
                    </a>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className={"product-block all mix fruit vagetables col-lg-4 col-md-6 col-sm-12"}>
                {" "}
                <div className={"inner-box"}>
                  {" "}
                  <div className={"image"}>
                    <a href={"/shop-product-details"}>
                      <img src={"images/resource/products/7.jpg"} alt={""} />
                    </a>
                  </div>
                  {" "}
                  <div className={"content"}>
                    {" "}
                    <h4>
                      <a href={"/shop-product-details"}>
                        {"Coffee Mug"}
                      </a>
                    </h4>
                    {" "}
                    <span className={"price"}>
                      {"$25.00"}
                    </span>
                    {" "}
                    <span className={"rating"}>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                    </span>
                    {" "}
                  </div>
                  {" "}
                  <div className={"icon-box"}>
                    {" "}
                    <a href={"/shop-product-details"} className={"ui-btn like-btn"}>
                      <i className={"fa fa-heart"}></i>
                    </a>
                    {" "}
                    <a href={"/shop-cart"} className={"ui-btn add-to-cart"}>
                      <i className={"fa fa-shopping-cart"}></i>
                    </a>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className={"product-block all mix dairy pantry meat vagetables col-lg-4 col-md-6 col-sm-12"}>
                {" "}
                <div className={"inner-box"}>
                  {" "}
                  <div className={"image"}>
                    <a href={"/shop-product-details"}>
                      <img src={"images/resource/products/8.jpg"} alt={""} />
                    </a>
                  </div>
                  {" "}
                  <div className={"content"}>
                    {" "}
                    <h4>
                      <a href={"/shop-product-details"}>
                        {"Smart Watch"}
                      </a>
                    </h4>
                    {" "}
                    <span className={"price"}>
                      {"$30.00"}
                    </span>
                    {" "}
                    <span className={"rating"}>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                      <i className={"fa fa-star"}></i>
                    </span>
                    {" "}
                  </div>
                  {" "}
                  <div className={"icon-box"}>
                    {" "}
                    <a href={"/shop-product-details"} className={"ui-btn like-btn"}>
                      <i className={"fa fa-heart"}></i>
                    </a>
                    {" "}
                    <a href={"/shop-cart"} className={"ui-btn add-to-cart"}>
                      <i className={"fa fa-shopping-cart"}></i>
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
    </>
  );
}
