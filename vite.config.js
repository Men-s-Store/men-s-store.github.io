import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import products from "./src/data/products.js";
import { SITE_URL, STORE_NAME, formatPrice } from "./src/data/store.js";

// بيعمل صفحة صغيرة لكل منتج (dist/p/<id>.html) فيها صورة المنتج كـ og:image
// لما الرابط يتبعت على واتساب، بتظهر صورة المنتج في الرسالة
// ولما حد يفتح الرابط بيتحول للموقع والمنتج مفتوح
function productSharePages() {
    return {
        name: "product-share-pages",
        apply: "build",
        generateBundle() {
            for (const p of products) {
                const title = `${p.disc} - ${formatPrice(p.price)}`;
                const image = SITE_URL + p.img;
                const target = `../?product=${encodeURIComponent(p.id)}`;
                this.emitFile({
                    type: "asset",
                    fileName: `p/${p.id}.html`,
                    source: `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title} | ${STORE_NAME}</title>
<meta property="og:type" content="product" />
<meta property="og:site_name" content="${STORE_NAME}" />
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${p.sm_disc}" />
<meta property="og:image" content="${image}" />
<meta property="og:image:type" content="image/jpeg" />
<meta property="og:url" content="${SITE_URL}p/${p.id}.html" />
<meta name="twitter:card" content="summary_large_image" />
<meta http-equiv="refresh" content="0; url=${target}" />
</head>
<body style="background:#1a1a1a;color:#fff;font-family:sans-serif;text-align:center;padding:20px">
<img src="../${p.img}" alt="${p.disc}" style="max-width:100%;max-height:70vh;border-radius:12px" />
<p><a href="${target}" style="color:#fcc646">${title}</a></p>
</body>
</html>
`,
                });
            }
        },
    };
}

export default defineConfig({
    plugins: [react(), productSharePages()],
    base: "./",
});
