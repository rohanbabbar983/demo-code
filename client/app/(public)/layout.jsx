import Header from "./components/Header";
import Footer from "./components/Footer";
import AdminWidget from "./components/AdminWidget";

async function getPostTypes() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/post-types`,
    {
      next: { revalidate: 3600 }, // ISR - revalidate every 1 hour
    }
  );
  return res.json();
}

export default async function PublicLayout({ children }) {
  const postTypes = await getPostTypes();

  // 🟢 Temporary state (UI only) → true for now
  const isAdmin = true;

  return (
    <section className="relative min-h-screen flex flex-col">
      <Header postTypes={postTypes} />

      <main className="flex-1">{children}</main>

      <Footer />

      {/* Show Admin Widget only if admin */}
      {isAdmin && <AdminWidget />}
    </section>
  );
}
