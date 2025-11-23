export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col gap-2 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} mano. All rights reserved.</p>
        <p>Home-made gift baskets from our home to yours.</p>
      </div>
    </footer>
  );
}
