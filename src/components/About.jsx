const FEATURES = [
    { icon: "fa-gem", title: "جودة عالية", text: "منتجات مختارة بعناية بخامات فاخرة تدوم معاك." },
    { icon: "fa-tags", title: "أسعار مناسبة", text: "أحدث الصيحات بأسعار تناسب الجميع." },
    { icon: "fa-brands fa-whatsapp", title: "طلب سهل", text: "اختار منتجاتك واطلب مباشرة عبر واتساب." },
    { icon: "fa-headset", title: "دعم سريع", text: "فريقنا جاهز يرد على استفساراتك في أي وقت." },
];

export default function About() {
    return (
        <section id="about" className="about" dir="rtl">
            <h2>
                ليه <span>Men's Store</span>؟
            </h2>
            <p className="about-intro">
                متجرك الأول للموضة والإكسسوارات الرجالية الفاخرة. نقدم لك أحدث صيحات الساعات، المحافظ، الأحزمة والشنط بأعلى
                جودة.
            </p>
            <div className="about-grid">
                {FEATURES.map((f) => (
                    <div key={f.title} className="about-card">
                        <i className={f.icon.startsWith("fa-brands") ? f.icon : `fa-solid ${f.icon}`}></i>
                        <h3>{f.title}</h3>
                        <p>{f.text}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
