export function Navbar() {
  return (
    <nav className="w-full border-b bg-muted">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <h1 className="text-3xl font-bold">Agderbenken</h1>

        <div className="flex gap-4">
          <button className="rounded-md bg-blue-500 px-5 py-2 text-white hover:bg-blue-600 transition-colors">
            Forside
          </button>
          <button className="rounded-md border px-5 py-2 hover:bg-muted-foreground/10 transition-colors">
            Parti
          </button>
          <button className="rounded-md border px-5 py-2 hover:bg-muted-foreground/10 transition-colors">
            Representanter
          </button>
          <button className="rounded-md border px-5 py-2 hover:bg-muted-foreground/10 transition-colors">
            Om Agderbenken
          </button>
        </div>
      </div>
    </nav>
  );
}