import { FACEBOOK_URL, LOCATION, PHONE_DISPLAY, whatsappLink } from "../data/store";

export default function Footer() {
    return (
        <footer dir="rtl">
            <div className="footer-container">
                {/* نبذة عن المتجر */}
                <div className="footer-col">
                    <h3 className="footer-logo">
                        MEN'S <span>STORE</span>
                    </h3>
                    <p className="footer-desc">
                        متجرك الأول للموضة والإكسسوارات الرجالية الفاخرة. نقدم لك أحدث صيحات الساعات، المحافظ، والأحزمة
                        بأعلى جودة.
                    </p>
                    <div className="social-links">
                        <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" aria-label="فيسبوك">
                            <i className="fa-brands fa-facebook-f"></i>
                        </a>
                        <a href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="واتساب">
                            <i className="fa-brands fa-whatsapp"></i>
                        </a>
                    </div>
                </div>

                {/* روابط سريعة */}
                <div className="footer-col">
                    <h4>روابط سريعة</h4>
                    <ul>
                        <li>
                            <a href="#hero">الرئيسية</a>
                        </li>
                        <li>
                            <a href="#products-section">المنتجات</a>
                        </li>
                        <li>
                            <a href="#about">عن المتجر</a>
                        </li>
                        <li>
                            <a href={whatsappLink()} target="_blank" rel="noreferrer">
                                تواصل معنا
                            </a>
                        </li>
                    </ul>
                </div>

                {/* معلومات التواصل */}
                <div className="footer-col">
                    <h4>تواصل معنا</h4>
                    <ul className="contact-info">
                        <li>
                            <i className="fa-solid fa-location-dot"></i> {LOCATION}
                        </li>
                        <li>
                            <i className="fa-solid fa-phone"></i> <span dir="ltr">{PHONE_DISPLAY}</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <p dir="ltr">
                    Made by Mostafa Ramy ❤️ &copy; {new Date().getFullYear()} <span>MEN'S STORE</span>
                </p>
            </div>
        </footer>
    );
}
