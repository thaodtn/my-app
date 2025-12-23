const BASE_URL = "http://localhost:3000";
export default function robots() {
    return {
        rules: {
            userAgent: '*', //cho phép tất cả công cụ có thể quét như Browsers, Postman, ...
            allow: '/',
            disallow: ['/admin/', '/private/']
        },
        sitemap: `${BASE_URL}/sitemap.xml`
    }
}