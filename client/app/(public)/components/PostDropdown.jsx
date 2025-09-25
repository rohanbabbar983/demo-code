import Link from "next/link";

export default function PostDropdown({ postTypes, mobile = false }) {
  return (
    <div
      className={
        mobile
          ? "pl-4 mt-2 space-y-2 text-sm"
          : "absolute left-0 top-full z-[100] cursor-pointer border  border-gray-300 text-start bg-white text-black rounded shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200"
      }
    >
      {postTypes.map((pt) => (
        <Link
          key={pt.slug}
          href={`/post/${pt.slug}`}
          className={mobile ? "block px-2 py-1 rounded hover:bg-gray-100" : "block rounded hover:bg-gray-100 pl-4 pr-16 py-2"}
        >
          {pt.name}
        </Link>
      ))}
    </div>
  );
}
