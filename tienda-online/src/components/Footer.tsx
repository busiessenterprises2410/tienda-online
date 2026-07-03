export default function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10">
      <div className="mx-auto max-w-5xl px-6 py-6 text-sm text-black/60 dark:text-white/60">
        © {new Date().getFullYear()} Tienda Online. Proyecto de práctica.
      </div>
    </footer>
  );
}
