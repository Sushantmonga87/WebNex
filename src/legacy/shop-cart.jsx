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
  }
];

export default function PageShopCart() {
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
            {"Cart"}
          </li>
          {" "}
        </ul>
        {" "}
        <h1 className={"title"}>
          {"Cart"}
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
  <section>
    {" "}
    <div className={"container pb-100"}>
      {" "}
      <div className={"section-content"}>
        {" "}
        <div className={"row"}>
          {" "}
          <div className={"col-md-12"}>
            {" "}
            <div className={"table-responsive"}>
              {" "}
              <table className={"table table-striped table-bordered tbl-shopping-cart"}>
                {" "}
                <thead>
                  {" "}
                  <tr>
                    {" "}
                    <th></th>
                    {" "}
                    <th>
                      {"Photo"}
                    </th>
                    {" "}
                    <th>
                      {"Product Name"}
                    </th>
                    {" "}
                    <th>
                      {"Price"}
                    </th>
                    {" "}
                    <th>
                      {"Quantity"}
                    </th>
                    {" "}
                    <th>
                      {"Total"}
                    </th>
                    {" "}
                  </tr>
                  {" "}
                </thead>
                {" "}
                <tbody>
                  {" "}
                  <tr className={"cart_item"}>
                    {" "}
                    <td className={"product-remove"}>
                      <a title={"Remove this item"} className={"remove"} href={"#"}>
                        {"×"}
                      </a>
                    </td>
                    {" "}
                    <td className={"product-thumbnail"}>
                      <a href={"#"}>
                        <img alt={"product"} src={"images/resource/products/1.jpg"} />
                      </a>
                    </td>
                    {" "}
                    <td className={"product-name"}>
                      <a href={"/shop-product-details"}>
                        {"Winter Black Jacket"}
                      </a>
                      {" "}
                      <ul className={"variation"}>
                        {" "}
                        <li className={"variation-size"}>
                          {"Size: "}
                          <span>
                            {"Medium"}
                          </span>
                        </li>
                        {" "}
                      </ul>
                    </td>
                    {" "}
                    <td className={"product-price"}>
                      <span className={"amount"}>
                        {"$36.00"}
                      </span>
                    </td>
                    {" "}
                    <td className={"product-quantity"}>
                      {" "}
                      <div className={"product-details__quantity"}>
                        {" "}
                        <div className={"quantity-box"}>
                          {" "}
                          <button type={"button"} className={"sub"}>
                            <i className={"fa fa-minus"}></i>
                          </button>
                          {" "}
                          <input type={"number"} id={"1"} defaultValue={"1"} />
                          {" "}
                          <button type={"button"} className={"add"}>
                            <i className={"fa fa-plus"}></i>
                          </button>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </td>
                    {" "}
                    <td className={"product-subtotal"}>
                      <span className={"amount"}>
                        {"$36.00"}
                      </span>
                    </td>
                    {" "}
                  </tr>
                  {" "}
                  <tr className={"cart_item"}>
                    {" "}
                    <td className={"product-remove"}>
                      <a title={"Remove this item"} className={"remove"} href={"#"}>
                        {"×"}
                      </a>
                    </td>
                    {" "}
                    <td className={"product-thumbnail"}>
                      <a href={"#"}>
                        <img alt={"product"} src={"images/resource/products/2.jpg"} />
                      </a>
                    </td>
                    {" "}
                    <td className={"product-name"}>
                      <a href={"/shop-product-details"}>
                        {"Swan Crop V-Neck Tee"}
                      </a>
                      {" "}
                      <ul className={"variation"}>
                        {" "}
                        <li className={"variation-size"}>
                          {"Size: "}
                          <span>
                            {"Small"}
                          </span>
                        </li>
                        {" "}
                      </ul>
                    </td>
                    {" "}
                    <td className={"product-price"}>
                      <span className={"amount"}>
                        {"$115.00"}
                      </span>
                    </td>
                    {" "}
                    <td className={"product-quantity"}>
                      {" "}
                      <div className={"product-details__quantity"}>
                        {" "}
                        <div className={"quantity-box"}>
                          {" "}
                          <button type={"button"} className={"sub"}>
                            <i className={"fa fa-minus"}></i>
                          </button>
                          {" "}
                          <input type={"number"} id={"1"} defaultValue={"1"} />
                          {" "}
                          <button type={"button"} className={"add"}>
                            <i className={"fa fa-plus"}></i>
                          </button>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </td>
                    {" "}
                    <td className={"product-subtotal"}>
                      <span className={"amount"}>
                        {"$115.00"}
                      </span>
                    </td>
                    {" "}
                  </tr>
                  {" "}
                  <tr className={"cart_item"}>
                    {" "}
                    <td className={"product-remove"}>
                      <a title={"Remove this item"} className={"remove"} href={"#"}>
                        {"×"}
                      </a>
                    </td>
                    {" "}
                    <td className={"product-thumbnail"}>
                      <a href={"#"}>
                        <img alt={"product"} src={"images/resource/products/3.jpg"} />
                      </a>
                    </td>
                    {" "}
                    <td className={"product-name"}>
                      <a href={"/shop-product-details"}>
                        {"Blue Solid Casual Shirt"}
                      </a>
                      {" "}
                      <ul className={"variation"}>
                        {" "}
                        <li className={"variation-size"}>
                          {"Size: "}
                          <span>
                            {"Large"}
                          </span>
                        </li>
                        {" "}
                      </ul>
                    </td>
                    {" "}
                    <td className={"product-price"}>
                      <span className={"amount"}>
                        {"$68.00"}
                      </span>
                    </td>
                    {" "}
                    <td className={"product-quantity"}>
                      {" "}
                      <div className={"product-details__quantity"}>
                        {" "}
                        <div className={"quantity-box"}>
                          {" "}
                          <button type={"button"} className={"sub"}>
                            <i className={"fa fa-minus"}></i>
                          </button>
                          {" "}
                          <input type={"number"} id={"1"} defaultValue={"1"} />
                          {" "}
                          <button type={"button"} className={"add"}>
                            <i className={"fa fa-plus"}></i>
                          </button>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </td>
                    {" "}
                    <td className={"product-subtotal"}>
                      <span className={"amount"}>
                        {"$68.00"}
                      </span>
                    </td>
                    {" "}
                  </tr>
                  {" "}
                  <tr className={"cart_item"}>
                    {" "}
                    <td colSpan={"3"}>
                      {" "}
                      <form className={"row g-3 coupon-form"}>
                        {" "}
                        <div className={"col-auto"}>
                          {" "}
                          <input type={"text"} name={"coupon_code"} className={"input-text form-control mr-1"} id={"coupon_code"} defaultValue={""} placeholder={"Coupon code"} />
                          {" "}
                        </div>
                        {" "}
                        <div className={"col-auto"}>
                          {" "}
                          <button type={"submit"} className={"apply-button"} name={"apply_coupon"} value={"Apply Coupon"}>
                            <span className={"btn-title"}>
                              {"Apply Coupon"}
                            </span>
                          </button>
                          {" "}
                        </div>
                        {" "}
                      </form>
                      {" "}
                    </td>
                    {" "}
                    <td colSpan={"2"}>
                      {" "}
                    </td>
                    {" "}
                    <td>
                      <button type={"button"} className={"theme-btn btn-style-one"}>
                        <span className={"btn-title"}>
                          {"Update Cart"}
                        </span>
                      </button>
                    </td>
                    {" "}
                  </tr>
                  {" "}
                </tbody>
                {" "}
              </table>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className={"col-md-12 mt-30"}>
            {" "}
            <div className={"row"}>
              {" "}
              <div className={"col-md-5"}>
                {" "}
                <h4>
                  {"Calculate Shipping"}
                </h4>
                {" "}
                <form className={"form"} action={"#"}>
                  {" "}
                  <div className={"mb-10"}>
                    {" "}
                    <select className={"form-control"}>
                      {" "}
                      <option>
                        {"Select Country"}
                      </option>
                      {" "}
                      <option>
                        {"Australia"}
                      </option>
                      {" "}
                      <option>
                        {"UK"}
                      </option>
                      {" "}
                      <option>
                        {"USA"}
                      </option>
                      {" "}
                    </select>
                    {" "}
                  </div>
                  {" "}
                  <div className={"mb-10"}>
                    {" "}
                    <input type={"text"} className={"form-control"} placeholder={"State/country"} defaultValue={""} />
                    {" "}
                  </div>
                  {" "}
                  <div className={"mb-10"}>
                    {" "}
                    <input type={"text"} className={"form-control"} placeholder={"Postcod/zip"} defaultValue={""} />
                    {" "}
                  </div>
                  {" "}
                  <div className={"mb-30"}>
                    {" "}
                    <button type={"button"} className={"theme-btn btn-style-one"}>
                      <span className={"btn-title"}>
                        {"Update Totals"}
                      </span>
                    </button>
                    {" "}
                  </div>
                  {" "}
                </form>
                {" "}
              </div>
              {" "}
              <div className={"col-md-2"}>
                {" "}
              </div>
              {" "}
              <div className={"col-md-5"}>
                {" "}
                <h4>
                  {"Cart Totals"}
                </h4>
                {" "}
                <table className={"table table-bordered cart-total"}>
                  {" "}
                  <tbody>
                    {" "}
                    <tr>
                      {" "}
                      <td>
                        {"Cart Subtotal"}
                      </td>
                      {" "}
                      <td>
                        {"$180.00"}
                      </td>
                      {" "}
                    </tr>
                    {" "}
                    <tr>
                      {" "}
                      <td>
                        {"Shipping and Handling"}
                      </td>
                      {" "}
                      <td>
                        {"$70.00"}
                      </td>
                      {" "}
                    </tr>
                    {" "}
                    <tr>
                      {" "}
                      <td>
                        {"Order Total"}
                      </td>
                      {" "}
                      <td>
                        {"$250.00"}
                      </td>
                      {" "}
                    </tr>
                    {" "}
                  </tbody>
                  {" "}
                </table>
                {" "}
                <a className={"theme-btn btn-style-one"} href={"/shop-checkout"}>
                  <span className={"btn-title"}>
                    {"Proceed to Checkout"}
                  </span>
                  {" "}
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
    </>
  );
}
