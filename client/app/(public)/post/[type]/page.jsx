// app/post/[type]/page.jsx
import { POSTS } from '../../../data/posts'
import PostCard from '../../components/PostCard'
import Sidebar from '../../components/Sidebar'

export default async function PostPage({ params, searchParams }) {
  const { type } = await params; // 'news' or 'articles'
  const query = await searchParams;
  const categoryFilter = query?.cat || null;

  // filter posts by type and optional category
  const items = POSTS.filter(
    (p) => p.type === type && (categoryFilter ? p.category === categoryFilter : true)
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      <section className="md:col-span-3 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl md:text-3xl font-semibold capitalize">
            Latest {type}
          </h1>
          <div className="text-sm text-gray-600">
            Showing {items.length} result(s)
          </div>
        </div>

        <div className="grid gap-4">
          {items.map((item) => (
            <PostCard key={item.id} post={item} />
          ))}
          {items.length === 0 && (
            <div className="p-6 border rounded text-gray-600">
              No posts found for this category.
            </div>
          )}
        </div>
      </section>

      <aside>
        <Sidebar />
      </aside>
    </div>
  );
}
