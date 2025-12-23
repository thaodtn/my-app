
import Link from "next/link";
import styles from "./blog.module.css";

export const posts = [
    {
        id: 'post1',
        title: 'Bai viet so 1',
        description: 'Noi dung chi tiet cua bai viet so 1',
        lastModified: '2025-12-18T10:00:00Z'
    },
    {
        id: 'post2',
        title: 'Bai viet so 2',
        description: 'Noi dung chi tiet cua bai viet so 2',
        lastModified: '2025-12-18T10:00:00Z'

    },
    {
        id: 'post3',
        title: 'Bai viet so 3',
        description: 'Noi dung chi tiet cua bai viet so 3',
        lastModified: '2025-12-18T10:00:00Z'

    },
]

async function fetchPosts() {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    if (!res.ok) {
        throw new Error("Fetch fail");
    }
    return res.json();
}

async function fetchUsers() {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!res.ok) {
        throw new Error("Fetch fail");
    }
    return res.json();
}

export default async function BlogPage() {
    // const posts = await fetchPosts();
    // const users = await fetchUsers();

    const [posts, users] = await Promise.all([
        fetchPosts(),
        fetchUsers()
    ])

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Blog Page</h1>
            <section>
                <h2>User List</h2>
                <ul>
                    {users.map(user => (
                        <li key={user.username}>{user.name} ({user.username})</li>
                    ))}
                </ul>
            </section>
            <section>
                <div className={styles.postList}>
                    {
                        posts.map((post) => (
                            <div key={post.id} className={styles.postCard}>
                                <h2>{post.title}</h2>
                                <p>{post.body.substring(0, 100)}...</p>
                                <Link href={`/blog/${post.id}`}>Read more</Link>
                            </div>
                        ))
                    }
                </div>
            </section>
        </div>
    )
}