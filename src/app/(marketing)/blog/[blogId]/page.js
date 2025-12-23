import Link from "next/link";
import {posts} from "../page";
import BlogIdDisplay from "./BlogIdDisplay";
import Image from "next/image";

export const dynamicParams = true;

export async function generateStaticParams() {
    return posts.map(post => ({
        blogId: post.id
    }));
}

export async function generateMetadata({ params }) {
    console.log('generateMetadata running');

    const { blogId } = await params; //blogId trùng với tên folder [blogId]
    const post = posts.find(p => p.id === blogId);

    if (!post) {
        return {
            title: "Khong tim thay bai viet"
        }
    }

    return {
        title: post.title,
        description: post.description
    }
}

//[{blogId: 'post1'}, {blogId: 'post2'}, {blogId: 'post3'}, {blogId: 'post3'}]
export default async function BlogDetailPage({ params }) {
    console.log('BlogDetailPage rendering');
    const { blogId } = await params; //blogId trùng với tên folder [blogId]
    const post = posts.find(p => p.id === blogId);

    return (
        <div>
            {post? 
                <>
                    <h2>Blog Detail Page - { blogId }</h2>
                    <h3>{post.title}</h3>
                    {/* <img src="https://placehold.co/600x400"/> */}
                    <Image 
                        src="/next.svg"
                        alt="Sample image"
                        width={250}
                        height={200}
                    />
                    <p>{post.description}</p>
                </> : 
                <>
                    <h1>Khong tim thay bai viet</h1>
                    <Link href='/blog'>Go to Blog</Link>
                </>
                }
            <BlogIdDisplay />
            
        </div>
    )
}