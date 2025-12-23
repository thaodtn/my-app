import { posts } from "./(marketing)/blog/page";
const BASE_URL = "http://localhost:3000";

export default async function sitemap() {
    const postUrls = posts.map((post) => ({
        url: `${BASE_URL}/blog/${post.id}`,
        lastModified: new Date(post.lastModified) //lastModified la dang string
    }))
    return [
        {
            url: BASE_URL,
            lastModified: new Date(),
        },
        {
            url: `${BASE_URL}/about`,
            lastModified: new Date(),
        },
        ...postUrls
    ]
}

