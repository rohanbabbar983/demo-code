export default function PostLayout({ children }) {

  return (
    <section className="relative min-h-screen flex flex-col">

      <main className="container mx-auto py-8">{children}</main>

    </section>
  );
}
