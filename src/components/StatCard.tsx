interface StatCardProps {
  label: string;
  value: number;
  description: string;
  color: "green" | "blue" | "orange" | "purple";
}

const colorMap = {
  green: { text: "text-stat-green", dot: "bg-stat-green", ring: "border-stat-green" },
  blue: { text: "text-stat-blue", dot: "bg-stat-blue", ring: "border-stat-blue" },
  orange: { text: "text-stat-orange", dot: "bg-stat-orange", ring: "border-stat-orange" },
  purple: { text: "text-stat-purple", dot: "bg-stat-purple", ring: "border-stat-purple" },
};

export default function StatCard({ label, value, description, color }: StatCardProps) {
  const c = colorMap[color];
  return (
    <div className="bg-card rounded-lg border border-border p-5">
      <p className={`text-xs font-mono uppercase tracking-wider ${c.text} mb-3`}>{label}</p>
      <div className={`w-10 h-10 rounded-full border-4 ${c.ring} flex items-center justify-center mb-3`}>
        <span className="text-sm font-bold text-foreground">{value}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className={`w-2 h-2 rounded-full ${c.dot}`} />
        <span className="text-xs text-muted-foreground">{description}</span>
      </div>
    </div>
  );
}
