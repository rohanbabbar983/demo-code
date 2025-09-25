// app/post/[type]/[slug]/page.jsx
import Image from "next/image";
import { POSTS } from "../../../data/posts";

export default async function PostDetail({ params }) {
  const { type, slug } = await params;
  const post = POSTS.find((p) => p.type === type && p.slug === slug);

  if (!post) {
    return <div className="p-6 border rounded">Article not found.</div>;
  }

  return (
    <article>
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <div className="mt-2 text-sm text-gray-500">
        {post.author} • {post.date} • {post.category}
      </div>
      <div className="mt-2">
        <Image
          src={post.image}
          alt={post.title}
          width={500}
          height={100}
          className="w-full md:h-[60vh] object-cover rounded"
        />
      </div>

      <div className="mt-6 min-h-screen prose max-w-none">
        <p>{post.content}</p>
        <p>(Dummy content — replace with CMS content later.)</p>
      </div>
    </article>
  );
}
