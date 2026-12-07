
import {
  LayoutDashboard,
  Target,
  CalendarDays,
  CheckSquare,
  Settings,
} from 'lucide-react'

function Sidebar() {
  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'My Habits', icon: Target },
    { name: 'Daily Tasks', icon: CheckSquare },
    { name: '30-Day Challenge', icon: CalendarDays },
    { name: 'Settings', icon: Settings },
  ]

  return (
    <aside className="w-64 min-h-screen bg-slate-950 text-white p-6">
      <h1 className="text-2xl font-bold mb-10">
        LifeReset<span className="text-emerald-400">.</span>
      </h1>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <button
              key={item.name}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              <Icon size={20} />
              {item.name}
            </button>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar;
