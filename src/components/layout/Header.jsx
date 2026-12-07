
import { Bell, Search } from 'lucide-react'

function Header() {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-8 py-5">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Good morning!
        </h2>
        <p className="text-sm text-slate-500">
          Let's make today count.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2">
          <Search size={18} className="text-slate-500" />
          <input
            type="text"
            placeholder="Search..."
            className="w-32 bg-transparent text-sm outline-none"
          />
        </div>

        <button aria-label="Notifications">
          <Bell size={21} />
        </button>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-700">
          V
        </div>
      </div>
    </header>
  )
}

export default Header;
