export default async function AuthLayout({ children }) {
  return (
    <section className="md:min-h-screen bg-blue-800 w-full">
      {children}
    </section>
  );
}