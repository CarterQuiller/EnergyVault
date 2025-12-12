"use client";

export const StatsCard = ({
  icon,
  label,
  value,
  color = "cyan",
  isLoading = false,
}: {
  icon: string;
  label: string;
  value: string | number;
  color?: "cyan" | "purple" | "pink" | "green" | "blue";
  isLoading?: boolean;
}) => {
  const colorClasses = {
    cyan: {
      border: "border-neon-cyan/30",
      text: "text-neon-cyan",
      shadow: "shadow-neon-cyan/20",
    },
    purple: {
      border: "border-neon-purple/30",
      text: "text-neon-purple",
      shadow: "shadow-neon-purple/20",
    },
    pink: {
      border: "border-neon-pink/30",
      text: "text-neon-pink",
      shadow: "shadow-neon-pink/20",
    },
    green: {
      border: "border-neon-green/30",
      text: "text-neon-green",
      shadow: "shadow-neon-green/20",
    },
    blue: {
      border: "border-neon-blue/30",
      text: "text-neon-blue",
      shadow: "shadow-neon-blue/20",
    },
  };

  const selectedColor = colorClasses[color] || colorClasses.cyan;

  return (
    <div
      className={`relative overflow-hidden glass rounded-xl border ${selectedColor.border} ${selectedColor.shadow} p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 group`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-current/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div className="relative z-10">
        <div className="text-4xl mb-3 neon-text">{icon}</div>
        <div className="space-y-2">
          {isLoading ? (
            <div className="h-10 bg-white/10 rounded animate-pulse"></div>
          ) : (
            <p className={`text-4xl font-bold neon-text ${selectedColor.text}`}>
              {value ?? "0"}
            </p>
          )}
          <p className="text-gray-400 font-medium text-sm">{label}</p>
        </div>
      </div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-current/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
    </div>
  );
};

