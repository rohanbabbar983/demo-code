import Image from "next/image";
import Link from "next/link";

export default function PostCard({ post }) {
  return (
    <article className="border-b border-gray-400 py-8  bg-white">
      <div className="grid grid-cols-1 md:grid-cols-[70%_1fr] gap-4">
        <div>
          <Link
            href={`/post/${post.type}/${post.slug}`}
            className="text-2xl text-blue-600 font-semibold hover:underline"
          >
            {post.title}
          </Link>
          <p className="text-base md:text-lg text-gray-600 line-clamp-2 mt-1">{post.excerpt}</p>
          <div className="mt-3 text-sm text-gray-500">
            <span>{post.author}</span> • <span>{post.date}</span> • <span className="capitalize text-blue-600">{post.category}</span>
          </div>
        </div>

        {/* Thumbnail */}
        <div className="">
          <Image
            src={post.image}
            alt={post.title}
            width={150}
            height={100}
            className="w-full h-48 sm:h-64 md:h-full object-cover rounded-2xl"
          />
        </div>
      </div>

      {/* Tags */}
      <div className="mt-3 flex flex-wrap gap-2">
        Tags: 
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs border px-2 py-0.5 rounded"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
