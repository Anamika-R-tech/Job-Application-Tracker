function Dashboard({ applications }) {
  const total = applications.length;

  const applied = applications.filter(
    (app) => app.status === "Applied"
  ).length;

  const oa = applications.filter(
    (app) => app.status === "OA"
  ).length;

  const interview = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const selected = applications.filter(
    (app) => app.status === "Selected"
  ).length;

  const rejected = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  const cards = [
    {
      title: "Total",
      value: total,
      icon: "📊",
      color: "bg-slate-800 text-white",
    },
    {
      title: "Applied",
      value: applied,
      icon: "📨",
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "OA",
      value: oa,
      icon: "💻",
      color: "bg-purple-100 text-purple-700",
    },
    {
      title: "Interview",
      value: interview,
      icon: "🎯",
      color: "bg-yellow-100 text-yellow-700",
    },
    {
      title: "Selected",
      value: selected,
      icon: "✅",
      color: "bg-green-100 text-green-700",
    },
    {
      title: "Rejected",
      value: rejected,
      icon: "❌",
      color: "bg-red-100 text-red-700",
    },
  ];

  return (
    <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`rounded-2xl p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md ${card.color}`}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold">
              {card.title}
            </h3>

            <span className="text-xl">
              {card.icon}
            </span>
          </div>

          <p className="mt-3 text-3xl font-bold">
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;