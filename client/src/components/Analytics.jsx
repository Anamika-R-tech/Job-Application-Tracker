import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Analytics({ applications }) {
  const statusData = [
    {
      name: "Applied",
      value: applications.filter((app) => app.status === "Applied").length,
      color: "#3b82f6",
    },
    {
      name: "OA",
      value: applications.filter((app) => app.status === "OA").length,
      color: "#8b5cf6",
    },
    {
      name: "Interview",
      value: applications.filter((app) => app.status === "Interview").length,
      color: "#f59e0b",
    },
    {
      name: "Selected",
      value: applications.filter((app) => app.status === "Selected").length,
      color: "#22c55e",
    },
    {
      name: "Rejected",
      value: applications.filter((app) => app.status === "Rejected").length,
      color: "#ef4444",
    },
  ];

  const total = applications.length;

  const chartData = statusData.filter((item) => item.value > 0);

  const getPercentage = (value) => {
    if (total === 0) {
      return 0;
    }

    return Math.round((value / total) * 100);
  };

  return (
    <div className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">
          Application Analytics
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Distribution of your applications by current status
        </p>
      </div>

      {total === 0 ? (
        <div className="rounded-xl bg-slate-50 p-10 text-center">
          <p className="text-4xl">📊</p>

          <p className="mt-3 font-semibold text-slate-700">
            No analytics available
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Add applications to view status distribution.
          </p>
        </div>
      ) : (
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={115}
                  paddingAngle={4}
                  stroke="none"
                >
                  {chartData.map((item) => (
                    <Cell
                      key={item.name}
                      fill={item.color}
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value, name) => [
                    `${value} application${value !== 1 ? "s" : ""}`,
                    name,
                  ]}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 10px 25px rgba(15, 23, 42, 0.1)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none relative -mt-[190px] text-center">
              <p className="text-sm font-medium text-slate-500">
                Total
              </p>

              <p className="text-4xl font-bold text-slate-800">
                {total}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {statusData.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-4"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-3.5 w-3.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />

                  <div>
                    <p className="font-semibold text-slate-800">
                      {item.name}
                    </p>

                    <p className="text-sm text-slate-500">
                      {getPercentage(item.value)}% of total
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-xl font-bold text-slate-800">
                    {item.value}
                  </p>

                  <p className="text-xs text-slate-500">
                    application{item.value !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Analytics;