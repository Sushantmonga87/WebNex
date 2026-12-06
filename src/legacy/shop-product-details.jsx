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
    "src": "js/bxslider.js"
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

export default function PageShopProductDetails() {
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
          {"Product Deatils"}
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
  <section className={"product-details"}>
    {" "}
    <div className={"container pb-70"}>
      {" "}
      <div className={"row"}>
        {" "}
        <div className={"col-lg-6 col-xl-6"}>
          {" "}
          <div className={"bxslider"}>
            {" "}
            <div className={"slider-content"}>
              {" "}
              <figure className={"image-box"}>
                <a href={"images/resource/products/product-details.jpg"} className={"lightbox-image"} data-fancybox={"gallery"}>
                  <img src={"images/resource/products/product-details.jpg"} alt={""} />
                </a>
              </figure>
              {" "}
              <div className={"slider-pager"}>
                {" "}
                <ul className={"thumb-box"}>
                  {" "}
                  <li>
                    {" "}
                    <a className={"active"} data-slide-index={"0"} href={"#"}>
                      {" "}
                      <figure>
                        <img src={"images/resource/products/product-details.jpg"} alt={""} />
                      </figure>
                      {" "}
                    </a>
                    {" "}
                  </li>
                  {" "}
                  <li>
                    {" "}
                    <a data-slide-index={"1"} href={"#"}>
                      {" "}
                      <figure>
                        <img src={"images/resource/products/product-details2.jpg"} alt={""} />
                      </figure>
                      {" "}
                    </a>
                    {" "}
                  </li>
                  {" "}
                  <li>
                    {" "}
                    <a data-slide-index={"2"} href={"#"}>
                      {" "}
                      <figure>
                        <img src={"images/resource/products/product-details3.jpg"} alt={""} />
                      </figure>
                      {" "}
                    </a>
                    {" "}
                  </li>
                  {" "}
                </ul>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"slider-content"}>
              {" "}
              <figure className={"image-box"}>
                <a href={"images/resource/products/product-details2.jpg"} className={"lightbox-image"} data-fancybox={"gallery"}>
                  <img src={"images/resource/products/product-details2.jpg"} alt={""} />
                </a>
              </figure>
              {" "}
              <div className={"slider-pager"}>
                {" "}
                <ul className={"thumb-box"}>
                  {" "}
                  <li>
                    {" "}
                    <a className={"active"} data-slide-index={"0"} href={"#"}>
                      {" "}
                      <figure>
                        <img src={"images/resource/products/product-details.jpg"} alt={""} />
                      </figure>
                      {" "}
                    </a>
                    {" "}
                  </li>
                  {" "}
                  <li>
                    {" "}
                    <a data-slide-index={"1"} href={"#"}>
                      {" "}
                      <figure>
                        <img src={"images/resource/products/product-details2.jpg"} alt={""} />
                      </figure>
                      {" "}
                    </a>
                    {" "}
                  </li>
                  {" "}
                  <li>
                    {" "}
                    <a data-slide-index={"2"} href={"#"}>
                      {" "}
                      <figure>
                        <img src={"images/resource/products/product-details3.jpg"} alt={""} />
                      </figure>
                      {" "}
                    </a>
                    {" "}
                  </li>
                  {" "}
                </ul>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"slider-content"}>
              {" "}
              <figure className={"image-box"}>
                <a href={"images/resource/products/product-details3.jpg"} className={"lightbox-image"} data-fancybox={"gallery"}>
                  <img src={"images/resource/products/product-details3.jpg"} alt={""} />
                </a>
              </figure>
              {" "}
              <div className={"slider-pager"}>
                {" "}
                <ul className={"thumb-box"}>
                  {" "}
                  <li>
                    {" "}
                    <a className={"active"} data-slide-index={"0"} href={"#"}>
                      {" "}
                      <figure>
                        <img src={"images/resource/products/product-details.jpg"} alt={""} />
                      </figure>
                      {" "}
                    </a>
                    {" "}
                  </li>
                  {" "}
                  <li>
                    {" "}
                    <a data-slide-index={"1"} href={"#"}>
                      {" "}
                      <figure>
                        <img src={"images/resource/products/product-details2.jpg"} alt={""} />
                      </figure>
                      {" "}
                    </a>
                    {" "}
                  </li>
                  {" "}
                  <li>
                    {" "}
                    <a data-slide-index={"2"} href={"#"}>
                      {" "}
                      <figure>
                        <img src={"images/resource/products/product-details3.jpg"} alt={""} />
                      </figure>
                      {" "}
                    </a>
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
        <div className={"col-lg-6 col-xl-6 product-info"}>
          {" "}
          <div className={"product-details__top"}>
            {" "}
            <h3 className={"product-details__title"}>
              {"Backpack "}
              <span>
                {"$76.00"}
              </span>
              {" "}
            </h3>
            {" "}
          </div>
          {" "}
          <div className={"product-details__reveiw"}>
            {" "}
            <i className={"fa fa-star"}></i>
            {" "}
            <i className={"fa fa-star"}></i>
            {" "}
            <i className={"fa fa-star"}></i>
            {" "}
            <i className={"fa fa-star"}></i>
            {" "}
            <i className={"fa fa-star"}></i>
            {" "}
            <span>
              {"2 Customer Reviews"}
            </span>
            {" "}
          </div>
          {" "}
          <div className={"product-details__content"}>
            {" "}
            <p className={"product-details__content-text1"}>
              {"Aliquam hendrerit a augue insuscipit. Etiam\r\n\t\t\t\t\t\t\taliquam massa quis des mauris commodo venenatis ligula commodo leez sed blandit\r\n\t\t\t\t\t\t\tconvallis dignissim onec vel pellentesque neque."}
            </p>
            {" "}
            <p className={"product-details__content-text2"}>
              <strong>
                {"REF."}
              </strong>
              {" 4231/406 "}
              <br />
              {"\r\n\t\t\t\t\t\t\tAvailable in store"}
            </p>
            {" "}
          </div>
          {" "}
          <div className={"product-details__quantity"}>
            {" "}
            <h3 className={"product-details__quantity-title"}>
              {"Choose quantity"}
            </h3>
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
          <div className={"product-details__buttons"}>
            {" "}
            <div className={"product-details__buttons-1"}>
              {" "}
              <a href={"/shop-cart"} className={"theme-btn btn-style-one"}>
                <span className={"btn-title"}>
                  {"Add to Cart"}
                </span>
              </a>
              {" "}
            </div>
            {" "}
            <div className={"product-details__buttons-2"}>
              {" "}
              <a href={"/shop-product-details"} className={"theme-btn btn-style-one"}>
                <span className={"btn-title"}>
                  {"Add to Wishlist"}
                </span>
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className={"product-details__social"}>
            {" "}
            <div className={"title mt-10"}>
              {" "}
              <h3>
                {"Share with friends"}
              </h3>
              {" "}
            </div>
            {" "}
            <ul className={"social-icon-one product-share"}>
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
  <section className={"product-description"}>
    {" "}
    <div className={"container pt-0 pb-90"}>
      {" "}
      <div className={"product-discription"}>
        {" "}
        <div className={"tabs-box"}>
          {" "}
          <div className={"tab-btn-box text-center"}>
            {" "}
            <ul className={"tab-btns tab-buttons clearfix"}>
              {" "}
              <li className={"tab-btn active-btn"} data-tab={"#tab-1"}>
                {"Description"}
              </li>
              {" "}
              <li className={"tab-btn"} data-tab={"#tab-2"}>
                {"Reviews"}
              </li>
              {" "}
            </ul>
            {" "}
          </div>
          {" "}
          <div className={"tabs-content"}>
            {" "}
            <div className={"tab active-tab"} id={"tab-1"}>
              {" "}
              <div className={"text"}>
                {" "}
                <h3 className={"product-description__title"}>
                  {"Description"}
                </h3>
                {" "}
                <p className={"product-description__text1"}>
                  {"From strategy and design to development and ongoing support, we create digital solutions that help your business work smarter and grow online."}
                </p>
                {" "}
                <div className={"product-description__list"}>
                  {" "}
                  <ul className={"list-unstyled"}>
                    {" "}
                    <li>
                      {" "}
                      <p>
                        <span className={"fa fa-arrow-right"}></span>
                        {" Nam at elit nec neque suscipit gravida."}
                      </p>
                      {" "}
                    </li>
                    {" "}
                    <li>
                      {" "}
                      <p>
                        <span className={"fa fa-arrow-right"}></span>
                        {" Aenean egestas orci eu maximus tincidunt."}
                      </p>
                      {" "}
                    </li>
                    {" "}
                    <li>
                      {" "}
                      <p>
                        <span className={"fa fa-arrow-right"}></span>
                        {" Curabitur vel turpis id tellus cursus laoreet.\r\n\t\t\t\t\t\t\t\t\t\t\t"}
                      </p>
                      {" "}
                    </li>
                    {" "}
                  </ul>
                  {" "}
                </div>
                {" "}
                <p className={"product-description__tex2"}>
                  {"From strategy and design to development and ongoing support, we create digital solutions that help your business work smarter and grow online."}
                </p>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"tab"} id={"tab-2"}>
              {" "}
              <div className={"customer-comment"}>
                {" "}
                <div className={"row clearfix"}>
                  {" "}
                  <div className={"col-lg-6 col-md-6 col-sm-12 comment-column"}>
                    {" "}
                    <div className={"single-comment-box"}>
                      {" "}
                      <div className={"inner-box"}>
                        {" "}
                        <figure className={"comment-thumb"}>
                          <img src={"images/resource/testi-thumb1-1.png"} alt={""} />
                        </figure>
                        {" "}
                        <div className={"inner"}>
                          {" "}
                          <ul className={"rating clearfix"}>
                            {" "}
                            <li>
                              <i className={"fas fa-star"}></i>
                            </li>
                            {" "}
                            <li>
                              <i className={"fas fa-star"}></i>
                            </li>
                            {" "}
                            <li>
                              <i className={"fas fa-star"}></i>
                            </li>
                            {" "}
                            <li>
                              <i className={"fas fa-star"}></i>
                            </li>
                            {" "}
                            <li>
                              <i className={"fas fa-star"}></i>
                            </li>
                            {" "}
                          </ul>
                          {" "}
                          <h5>
                            {"Jon D. William, "}
                            <span>
                              {"10 Jan, 2023 . 4:00 pm"}
                            </span>
                          </h5>
                          {" "}
                          <p>
                            {"Aliquam hendrerit a augue insuscipit. Etiam aliquam massa quis des mauris commodo."}
                          </p>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className={"col-lg-6 col-md-6 col-sm-12 comment-column"}>
                    {" "}
                    <div className={"single-comment-box"}>
                      {" "}
                      <div className={"inner-box"}>
                        {" "}
                        <figure className={"comment-thumb"}>
                          <img src={"images/resource/testi-thumb1-2.png"} alt={""} />
                        </figure>
                        {" "}
                        <div className={"inner"}>
                          {" "}
                          <ul className={"rating clearfix"}>
                            {" "}
                            <li>
                              <i className={"fas fa-star"}></i>
                            </li>
                            {" "}
                            <li>
                              <i className={"fas fa-star"}></i>
                            </li>
                            {" "}
                            <li>
                              <i className={"fas fa-star"}></i>
                            </li>
                            {" "}
                            <li>
                              <i className={"fas fa-star"}></i>
                            </li>
                            {" "}
                            <li>
                              <i className={"fas fa-star"}></i>
                            </li>
                            {" "}
                          </ul>
                          {" "}
                          <h5>
                            {"Aleesha Brown, "}
                            <span>
                              {"12 Feb, 2023 . 8:00 pm"}
                            </span>
                          </h5>
                          {" "}
                          <p>
                            {"Aliquam hendrerit a augue insuscipit. Etiam aliquam massa quis des mauris commodo."}
                          </p>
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
              <div className={"comment-box"}>
                {" "}
                <h3>
                  {"Add Your Comments"}
                </h3>
                {" "}
                <form id={"contact_form"} name={"contact_form"} className={""} action={"includes/sendmail.php"} method={"post"}>
                  {" "}
                  <div className={"mb-3"}>
                    {" "}
                    <textarea name={"form_message"} className={"form-control required"} rows={"7"} placeholder={"Enter Message"}></textarea>
                    {" "}
                  </div>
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
                  <div className={"col-lg-12 col-md-12 col-sm-12 column"}>
                    {" "}
                    <div className={"review-box clearfix"}>
                      {" "}
                      <p>
                        {"Your Review"}
                      </p>
                      {" "}
                      <ul className={"rating clearfix"}>
                        {" "}
                        <li>
                          <i className={"far fa-star"}></i>
                        </li>
                        {" "}
                        <li>
                          <i className={"far fa-star"}></i>
                        </li>
                        {" "}
                        <li>
                          <i className={"far fa-star"}></i>
                        </li>
                        {" "}
                        <li>
                          <i className={"far fa-star"}></i>
                        </li>
                        {" "}
                        <li>
                          <i className={"far fa-star"}></i>
                        </li>
                        {" "}
                      </ul>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className={"col-lg-12 col-md-12 col-sm-12 column"}>
                    {" "}
                    <div className={"form-group clearfix"}>
                      {" "}
                      <div className={"custom-controls-stacked"}>
                        {" "}
                        <label className={"custom-control material-checkbox"}>
                          {" "}
                          <input type={"checkbox"} className={"material-control-input"} />
                          {" "}
                          <span className={"material-control-indicator"}></span>
                          {" "}
                          <span className={"description"}>
                            {"Save my name, email, and website in this browser for the next time I comment."}
                          </span>
                          {" "}
                        </label>
                        {" "}
                      </div>
                      {" "}
                    </div>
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
      </div>
      {" "}
    </div>
    {" "}
  </section>
  {" "}
  {" "}
  <section className={"related-product"}>
    {" "}
    <div className={"container pt-0 pb-90"}>
      {" "}
      <h3>
        {"Related Products"}
      </h3>
      {" "}
      <div className={"row clearfix"}>
        {" "}
        <div className={"col"}>
          {" "}
          {" "}
          <div className={"mixitup-gallery"}>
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
                        {"Headphone"}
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
                        {"Lagage"}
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
                        {"Watch"}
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
                        {"SD Card"}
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
      {" "}
      {" "}
    </>
  );
}
