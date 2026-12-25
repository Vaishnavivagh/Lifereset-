import {useState, useEffect} from 'react';
import StatCard from '../../components/ui/StatCard.jsx';
import ChallengeTracker from '../../components/ui/ChallengeTracker.jsx';
import {
  Flame,
  Target,
  CheckCircle2,
  CalendarDays,
} from 'lucide-react'

function Dashboard() {
  const [habits, setHabits] = useState(() => {
  const savedHabits = localStorage.getItem("lifereset-habits");
  const savedDate = localStorage.getItem("lifereset-habits-date");

  const today = new Date().toDateString();

  if (savedDate === today && savedHabits) {
    return JSON.parse(savedHabits);
  }

  return [
    { name: 'Morning Exercise', time: '7:00 AM', completed: false },
    { name: 'Read 20 Pages', time: '9:00 AM', completed: false },
    { name: 'Drink 2L Water', time: 'Throughout the day', completed: false },
    { name: 'Evening Walk', time: '6:00 PM', completed: false },
  ];
});

  // const [completedChallengeDays, setCompletedChallengeDays] = useState(12);
      const [completedDays, setCompletedDays] = useState(() => {
  const savedDays = localStorage.getItem("lifereset-completed-days");

  return savedDays
    ? JSON.parse(savedDays)
    : Array.from({ length: 12 }, (_, index) => index + 1);
});

      const completedChallengeDays = completedDays.length;


    const toggleHabit = (selectedName) => {
       setHabits((currentHabits) =>
          currentHabits.map((habit) =>
          habit.name === selectedName                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                
          ? { ...habit, completed: !habit.completed }
          : habit
          )
        )
    }
    useEffect(() => {
  const today = new Date().toDateString();

  localStorage.setItem(
    "lifereset-habits",
    JSON.stringify(habits)
  );

  localStorage.setItem(
    "lifereset-habits-date",
    today
  );
}, [habits]);
    const completedCount = habits.filter(   
         (habit) => habit.completed
    ).length

    const completionPercentage = Math.round(
          (completedCount / habits.length) * 100
    )
    const challengePercentage = Math.round(
          (completedChallengeDays / 30) * 100
   );

  return (
    <div className="p-8">

      {/* Welcome */}
      <section className="mb-8">
        <p className="mb-2 text-sm font-medium text-emerald-700">
          WEDNESDAY, YOUR FRESH START
        </p>

        <h1 className="text-3xl font-bold text-slate-900">
          Your next chapter starts today.
        </h1>

        <p className="mt-2 text-slate-500">
          Small steps every day. Big changes over time.
        </p>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Active Habits"
          value= {habits.length}
          subtitle="Habits you're building"
          icon={Flame}
        />

        <StatCard
         title="Completed Today"
         value={`${completedCount}/${habits.length}`}
         subtitle={`${completionPercentage}% completed`}
         icon={CheckCircle2}
        />

        <StatCard
          title="Current Streak"
          value="7 Days"
          subtitle="Your consistency matters"
          icon={Target}
        />

        <StatCard
          title="Challenge Progress"
          value={`${completedChallengeDays}/30`}
          subtitle="Days completed"
          icon={CalendarDays}
        />

      </section>

      {/* Main content */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">

        {/* Habits */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Today's Habits
            </h2>

            <span className="text-sm text-emerald-700">
              View all
            </span>
          </div>

          <div className="space-y-5">
            {habits.map((habit) => (
                    <button
                     key={habit.name}
                     onClick={() => toggleHabit(habit.name)}
                     className={`rounded-full px-3 py-1 text-xs font-medium ${
                     habit.completed
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-slate-100 text-slate-500'
                    }`}
                   >
                  {habit.completed ? 'Completed' : 'Mark Complete'}
                   </button>
            ))}
          </div>
        </div>

        {/* Challenge */}
        <div className="rounded-2xl bg-emerald-950 p-6 text-white">
          <p className="text-sm text-emerald-300">
            YOUR TRANSFORMATION
          </p>

          <h2 className="mt-3 text-2xl font-bold">
            30-Day LifeReset Challenge
          </h2>

          <p className="mt-2 text-sm text-emerald-100">
            You're building better habits, one day at a time.
          </p>

          <div className="mt-8">
            <div className="mb-2 flex justify-between text-sm">
              <span>Overall progress</span>
              {challengePercentage}%
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-emerald-800">
              <div className="h-full  rounded-full bg-emerald-400"  style={{ width: `${challengePercentage}%` }}/>
            </div>

            <p className="mt-3 text-sm text-emerald-200">
              {completedChallengeDays} of 30 days completed
            </p>
          </div>
        </div>

        <ChallengeTracker 
          completedDays={completedDays}
          setCompletedDays={setCompletedDays}
        />

      </section>
    </div>
  )
}

export default Dashboard;
