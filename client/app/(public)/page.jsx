export default function Home() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <section className="lg:col-span-2 space-y-6">
        <div className="border rounded p-6">
          <h2 className="text-2xl font-bold">Welcome to Classic CA Forum</h2>
          <p className="mt-2 text-gray-600">Latest news, articles and discussion for CA professionals and businesses.</p>
        </div>

        <div className="grid gap-4">
          <a href="/post/news" className="block p-4 border rounded hover:shadow">Latest News</a>
          <a href="/post/articles" className="block p-4 border rounded hover:shadow">Articles</a>
        </div>
      </section>

      <aside>
        <div className="border rounded p-4">Quick Links</div>
      </aside>
    </div>
  )
}
