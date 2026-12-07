
import Sidebar from './components/layout/Sidebar'
import Header from './components/layout/Header'
import Dashboard from './features/dashboard/Dashboard'

import {
  Flame,
  Target,
  CheckCircle2,
  CalendarDays,
} from 'lucide-react'

function App() {
  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <main className="min-w-0 flex-1">

        {/* Header */}
        <Header />
        <Dashboard />

        
      </main>
    </div>
  )
}

export default App;
