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

export default function PageShopProducts() {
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
      {" "}
      <div className={"mixitup-gallery"}>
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
          <div className={"product-block all mix pantry fruit col-lg-3 col-md-6 col-sm-12"}>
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
          <div className={"product-block all mix dairy meat fruit col-lg-3 col-md-6 col-sm-12"}>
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
          <div className={"product-block all mix pantry fruit vagetables col-lg-3 col-md-6 col-sm-12"}>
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
                  {"$42.00"}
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
          <div className={"product-block all mix dairy meat vagetables col-lg-3 col-md-6 col-sm-12"}>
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
          <div className={"product-block all mix pantry meat fruit col-lg-3 col-md-6 col-sm-12"}>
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
          <div className={"product-block all mix dairy pantry col-lg-3 col-md-6 col-sm-12"}>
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
          <div className={"product-block all mix fruit vagetables col-lg-3 col-md-6 col-sm-12"}>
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
                  {"$20.00"}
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
          <div className={"product-block all mix dairy pantry meat vagetables col-lg-3 col-md-6 col-sm-12"}>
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
                  {"$40.00"}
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
    </>
  );
}
