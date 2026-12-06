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

export default function PageShopCheckout() {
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
            {"Shop"}
          </li>
          {" "}
        </ul>
        {" "}
        <h1 className={"title"}>
          {"Checkout"}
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
    <div className={"container pt-70"}>
      {" "}
      <div className={"section-content"}>
        {" "}
        <form id={"checkout-form"} action={"#"}>
          {" "}
          <div className={"row mt-30"}>
            {" "}
            <div className={"col-md-6"}>
              {" "}
              <div className={"billing-details"}>
                {" "}
                <h3 className={"mb-30"}>
                  {"Billing Details"}
                </h3>
                {" "}
                <div className={"row"}>
                  {" "}
                  <div className={"mb-3 col-md-6"}>
                    {" "}
                    <label for={"checkuot-form-fname"}>
                      {"First Name"}
                    </label>
                    {" "}
                    <input id={"checkuot-form-fname"} type={"email"} className={"form-control"} placeholder={"First Name"} />
                    {" "}
                  </div>
                  {" "}
                  <div className={"mb-3 col-md-6"}>
                    {" "}
                    <label for={"checkuot-form-lname"}>
                      {"Last Name"}
                    </label>
                    {" "}
                    <input id={"checkuot-form-lname"} type={"email"} className={"form-control"} placeholder={"Last Name"} />
                    {" "}
                  </div>
                  {" "}
                  <div className={"col-md-12"}>
                    {" "}
                    <div className={"mb-3"}>
                      {" "}
                      <label for={"checkuot-form-cname"}>
                        {"Company Name"}
                      </label>
                      {" "}
                      <input id={"checkuot-form-cname"} type={"email"} className={"form-control"} placeholder={"Company Name"} />
                      {" "}
                    </div>
                    {" "}
                    <div className={"mb-3"}>
                      {" "}
                      <label for={"checkuot-form-email"}>
                        {"Email Address"}
                      </label>
                      {" "}
                      <input id={"checkuot-form-email"} type={"email"} className={"form-control"} placeholder={"Email Address"} />
                      {" "}
                    </div>
                    {" "}
                    <div className={"mb-3"}>
                      {" "}
                      <label for={"checkuot-form-address"}>
                        {"Address"}
                      </label>
                      {" "}
                      <input id={"checkuot-form-address"} type={"email"} className={"form-control"} placeholder={"Street address"} />
                      {" "}
                    </div>
                    {" "}
                    <div className={"mb-3"}>
                      {" "}
                      <input type={"email"} className={"form-control"} placeholder={"Apartment, suite, unit etc. (optional)"} />
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className={"mb-3 col-md-6"}>
                    {" "}
                    <label for={"checkuot-form-city"}>
                      {"City"}
                    </label>
                    {" "}
                    <input id={"checkuot-form-city"} type={"email"} className={"form-control"} placeholder={"City"} />
                    {" "}
                  </div>
                  {" "}
                  <div className={"mb-3 col-md-6"}>
                    {" "}
                    <label>
                      {"State/Province"}
                    </label>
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
                  <div className={"mb-3 col-md-6"}>
                    {" "}
                    <label for={"checkuot-form-zip"}>
                      {"Zip/Postal Code"}
                    </label>
                    {" "}
                    <input id={"checkuot-form-zip"} type={"email"} className={"form-control"} placeholder={"Zip/Postal Code"} />
                    {" "}
                  </div>
                  {" "}
                  <div className={"mb-3 col-md-6"}>
                    {" "}
                    <label>
                      {"Country"}
                    </label>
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
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"col-md-6"}>
              {" "}
              <h3>
                {"Additional information"}
              </h3>
              {" "}
              <label for={"order_comments"} className={""}>
                {"Order notes "}
                <span className={"optional"}>
                  {"(optional)"}
                </span>
              </label>
              {" "}
              <textarea id={"order_comments"} className={"form-control"} placeholder={"Notes about your order, e.g. special notes for delivery."} rows={"3"}></textarea>
              {" "}
            </div>
            {" "}
            <div className={"col-md-12 mt-30"}>
              {" "}
              <h3>
                {"Your order"}
              </h3>
              {" "}
              <table className={"table table-striped table-bordered tbl-shopping-cart"}>
                {" "}
                <thead>
                  {" "}
                  <tr>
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
                      {"Total"}
                    </th>
                    {" "}
                  </tr>
                  {" "}
                </thead>
                {" "}
                <tbody>
                  {" "}
                  <tr>
                    {" "}
                    <td className={"product-thumbnail"}>
                      <a href={"/shop-product-details"}>
                        <img alt={"product"} src={"images/resource/products/1.jpg"} />
                      </a>
                    </td>
                    {" "}
                    <td className={"product-name"}>
                      <a href={"/shop-product-details"}>
                        {"Headphone"}
                      </a>
                      {" x 2"}
                    </td>
                    {" "}
                    <td>
                      <span className={"amount"}>
                        {"$36.00"}
                      </span>
                    </td>
                    {" "}
                  </tr>
                  {" "}
                  <tr>
                    {" "}
                    <td className={"product-thumbnail"}>
                      <a href={"/shop-product-details"}>
                        <img alt={"product"} src={"images/resource/products/2.jpg"} />
                      </a>
                    </td>
                    {" "}
                    <td className={"product-name"}>
                      <a href={"/shop-product-details"}>
                        {"Lagage"}
                      </a>
                      {" x 3"}
                    </td>
                    {" "}
                    <td>
                      <span className={"amount"}>
                        {"$115.00"}
                      </span>
                    </td>
                    {" "}
                  </tr>
                  {" "}
                  <tr>
                    {" "}
                    <td className={"product-thumbnail"}>
                      <a href={"/shop-product-details"}>
                        <img alt={"product"} src={"images/resource/products/3.jpg"} />
                      </a>
                    </td>
                    {" "}
                    <td className={"product-name"}>
                      <a href={"/shop-product-details"}>
                        {"Watch"}
                      </a>
                      {" x 1"}
                    </td>
                    {" "}
                    <td>
                      <span className={"amount"}>
                        {"$68.00"}
                      </span>
                    </td>
                    {" "}
                  </tr>
                  {" "}
                  <tr>
                    {" "}
                    <td>
                      {"Cart Subtotal"}
                    </td>
                    {" "}
                    <td>
                      {" "}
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
                      {" "}
                    </td>
                    {" "}
                    <td>
                      {"Free Shipping"}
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
                      {" "}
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
            </div>
            {" "}
            <div className={"col-md-12 mt-60"}>
              {" "}
              <div className={"payment-method innerpage"}>
                {" "}
                <h3>
                  {"Choose a Payment Method"}
                </h3>
                {" "}
                <ul className={"accordion-box"}>
                  {" "}
                  <li className={"accordion block active-block"}>
                    {" "}
                    <div className={"acc-btn active"}>
                      {" "}
                      <div className={"icon-outer"}>
                        <i className={"lnr-icon-chevron-down"}></i>
                      </div>
                      {"\r\n      \t\t\t\t\t\t\t\tCredir Card / Debit Card\r\n      \t\t\t\t\t\t\t"}
                    </div>
                    {" "}
                    <div className={"acc-content current"}>
                      {" "}
                      <div className={"payment-info"}>
                        {" "}
                        <div className={"row clearfix"}>
                          {" "}
                          <div className={"col-lg-6 col-md-6 col-sm-12 column"}>
                            {" "}
                            <div className={"field-input mb-3"}>
                              {" "}
                              <input type={"text"} className={"form-control"} name={"name"} placeholder={"Name on the Card"} required={true} />
                              {" "}
                            </div>
                            {" "}
                          </div>
                          {" "}
                          <div className={"col-lg-6 col-md-6 col-sm-12 column"}>
                            {" "}
                            <div className={"field-input mb-3"}>
                              {" "}
                              <input type={"text"} className={"form-control"} name={"number"} placeholder={"Card Number"} required={true} />
                              {" "}
                            </div>
                            {" "}
                          </div>
                          {" "}
                          <div className={"col-lg-3 col-md-6 col-sm-12 column"}>
                            {" "}
                            <div className={"field-input mb-3"}>
                              {" "}
                              <input type={"text"} className={"form-control"} name={"date"} placeholder={"Expiry Date"} required={true} />
                              {" "}
                            </div>
                            {" "}
                          </div>
                          {" "}
                          <div className={"col-lg-3 col-md-6 col-sm-12 column"}>
                            {" "}
                            <div className={"field-input mb-3"}>
                              {" "}
                              <input type={"text"} className={"form-control"} name={"code"} placeholder={"Security Code"} required={true} />
                              {" "}
                            </div>
                            {" "}
                          </div>
                          {" "}
                          <div className={"col-lg-6 col-md-12 col-sm-12 column"}>
                            {" "}
                            <div className={"field-input message-btn"}>
                              {" "}
                              <button type={"submit"} className={"theme-btn btn-style-one"} data-loading-text={"Please wait..."}>
                                <span className={"btn-title"}>
                                  {"Make Payment"}
                                </span>
                              </button>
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
                  </li>
                  {" "}
                  <li className={"accordion block"}>
                    {" "}
                    <div className={"acc-btn"}>
                      {" "}
                      <div className={"icon-outer"}>
                        <i className={"lnr-icon-chevron-down"}></i>
                      </div>
                      {"\r\n      \t\t\t\t\t\t\t\tDirect Bank Transfer\r\n      \t\t\t\t\t\t\t"}
                    </div>
                    {" "}
                    <div className={"acc-content"}>
                      {" "}
                      <div className={"payment-info"}>
                        {" "}
                        <p className={"mb-0"}>
                          {"Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order won’t be shipped until the funds have cleared in our account."}
                        </p>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </li>
                  {" "}
                  <li className={"accordion block"}>
                    {" "}
                    <div className={"acc-btn"}>
                      {" "}
                      <div className={"icon-outer"}>
                        <i className={"lnr-icon-chevron-down"}></i>
                      </div>
                      {"\r\n      \t\t\t\t\t\t\t\tCheque Payment\r\n      \t\t\t\t\t\t\t"}
                    </div>
                    {" "}
                    <div className={"acc-content"}>
                      {" "}
                      <div className={"payment-info"}>
                        {" "}
                        <p className={"mb-0"}>
                          {"Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order won’t be shipped until the funds have cleared in our account."}
                        </p>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </li>
                  {" "}
                  <li className={"accordion block"}>
                    {" "}
                    <div className={"acc-btn"}>
                      {" "}
                      <div className={"icon-outer"}>
                        <i className={"lnr-icon-chevron-down"}></i>
                      </div>
                      {"\r\n      \t\t\t\t\t\t\t\tOther Payment\r\n      \t\t\t\t\t\t\t"}
                    </div>
                    {" "}
                    <div className={"acc-content"}>
                      {" "}
                      <div className={"payment-info"}>
                        {" "}
                        <p className={"mb-0"}>
                          {"Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order won’t be shipped until the funds have cleared in our account."}
                        </p>
                        {" "}
                      </div>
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
        </form>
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
