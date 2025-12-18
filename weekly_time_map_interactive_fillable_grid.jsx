import { useState } from "react";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const HOURS = Array.from({ length: 24 }, (_, i) => `${i}:00`);

const CATEGORIES = {
  Sleep: "bg-gray-800",
  Class: "bg-blue-500",
  Study: "bg-green-500",
  Work: "bg-yellow-400",
  Personal: "bg-purple-500",
  Free: "bg-white",
};

const emptyGrid = () => ({});

export default function WeeklyTimeMap() {
  const [mode, setMode] = useState("Actual");
  const [grids, setGrids] = useState({
    Actual: emptyGrid(),
    Ideal: emptyGrid(),
  });
  const [active, setActive] = useState("Free");

  const toggleCell = (day, hour) => {
    const key = `${day}-${hour}`;
    setGrids({
      ...grids,
      [mode]: { ...grids[mode], [key]: active },
    });
  };

  const totals = Object.keys(CATEGORIES).reduce((acc, cat) => {
    acc[cat] = Object.values(grids[mode]).filter((v) => v === cat).length;
    return acc;
  }, {});

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Weekly Time Map (Interactive)</h1>

      {/* Mode Toggle */}
      <div className="flex gap-2">
        {["Actual", "Ideal"].map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`px-4 py-2 rounded border font-medium ${
              mode === m ? "bg-black text-white" : "bg-white"
            }`}
          >
            {m} Week
          </button>
        ))}
      </div>

      {/* Category Selector */}
      <div className="flex flex-wrap gap-2">
        {Object.keys(CATEGORIES).map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-3 py-1 rounded border text-sm font-medium ${
              active === cat ? "ring-2 ring-black" : ""
            } ${CATEGORIES[cat]}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="overflow-x-auto">
        <table className="border-collapse">
          <thead>
            <tr>
              <th className="w-20"></th>
              {DAYS.map((day) => (
                <th key={day} className="px-3 py-2 text-sm font-semibold border">
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {HOURS.map((hour) => (
              <tr key={hour}>
                <td className="text-xs px-2 border font-medium">{hour}</td>
                {DAYS.map((day) => {
                  const key = `${day}-${hour}`;
                  const value = grids[mode][key] || "Free";
                  return (
                    <td
                      key={key}
                      onClick={() => toggleCell(day, hour)}
                      className={`w-20 h-8 border cursor-pointer ${CATEGORIES[value]}`}
                      title={value}
                    />
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
        {Object.keys(totals).map((cat) => (
          <div key={cat} className="flex items-center gap-2">
            <div className={`w-4 h-4 border ${CATEGORIES[cat]}`} />
            <span>{cat}: {totals[cat]} hrs</span>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-500">
        Complete both views to compare your real schedule with your ideal one.
      </p>
    </div>
  );
}
