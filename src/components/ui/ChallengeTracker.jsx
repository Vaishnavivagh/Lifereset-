// import { useState } from "react";

function ChallengeTracker({ completedDays, setCompletedDays }) {
  const days = Array.from({ length: 30 }, (_, index) => index + 1);

  // const [completedDays, setCompletedDays] = useState([]);

  const completedCount = completedDays.length;

const progressPercentage = Math.round(
  (completedCount / 30) * 100
);

  // ADD THE FUNCTION HERE
  const toggleDay = (selectedDay) => {
    setCompletedDays((currentDays) =>
      currentDays.includes(selectedDay)
        ? currentDays.filter((day) => day !== selectedDay)
        : [...currentDays, selectedDay]
    );
  };

    return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900">
        30-Day Challenge
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        Track your progress, one day at a time.
      </p>
      <div className="mt-6 flex items-center justify-between">
  <div>
    <p className="text-sm text-gray-500">
      Completed Days
    </p>
    <p className="text-2xl font-bold text-gray-900">
      {completedCount}/30
    </p>
  </div>

  <div className="text-right">
    <p className="text-sm text-gray-500">
      Your Progress
    </p>
    <p className="text-2xl font-bold text-emerald-600">
      {progressPercentage}%
    </p>
  </div>
</div>




        <div className="mt-6 grid grid-cols-5 gap-3">
           {days.map((day) => (
           <button
  key={day}
  onClick={() => toggleDay(day)}
  className={`flex h-12 items-center justify-center rounded-xl text-sm font-semibold transition ${
    completedDays.includes(day)
      ? "bg-emerald-500 text-white"
      : "bg-gray-100 text-gray-700 hover:bg-emerald-100"
  }`}
>
  {day}
</button>
          ))}
        </div>
    </div>
  );
}

export default ChallengeTracker;