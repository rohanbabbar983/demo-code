import { ChevronRight } from "lucide-react";

export default function Sidebar({categories = ['gst','income-tax','company-law','audit']}) {
  return (
    <aside className="space-y-8">
      <div className="border border-gray-400 rounded p-4">
        <h3 className="font-semibold mb-2">Popular Categories</h3>
        <ul className="space-y-1 text-base">
          {categories.map(cat => (
            <li key={cat}>
              <a href={`?cat=${cat}`} className="hover:underline text-blue-600 flex gap-1 items-center capitalize"><ChevronRight size={14}/> {cat.replace('-', ' ')}</a>
            </li>
          ))}
        </ul>
      </div>

      <div className="border border-gray-400 rounded p-4">
        <h3 className="font-semibold mb-2">Popular Tags</h3>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs border px-2 py-0.5 rounded">gst</span>
          <span className="text-xs border px-2 py-0.5 rounded">itr</span>
          <span className="text-xs border px-2 py-0.5 rounded">audit</span>
        </div>
      </div>
    </aside>
  )
}
