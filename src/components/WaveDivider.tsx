"use client";

export default function WaveDivider({
  color = "#d4a853",
  opacity = 0.06,
  flip = false,
}: {
  color?: string;
  opacity?: number;
  flip?: boolean;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""}`}
      style={{ height: "60px" }}
    >
      <svg
        viewBox="0 0 1440 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        <path
          d="M0 30C240 10 480 50 720 30C960 10 1200 50 1440 30V60H0V30Z"
          fill={color}
          fillOpacity={opacity}
        />
        <path
          d="M0 40C360 20 720 55 1080 35C1260 25 1380 42 1440 40V60H0V40Z"
          fill={color}
          fillOpacity={opacity * 0.5}
        />
      </svg>
    </div>
  );
}

export function OrbitDivider() {
  return (
    <div className="flex items-center justify-center py-8">
      <svg
        width="200"
        height="24"
        viewBox="0 0 200 24"
        fill="none"
        className="opacity-30"
      >
        <line
          x1="0"
          y1="12"
          x2="80"
          y2="12"
          stroke="url(#lineGradLeft)"
          strokeWidth="0.5"
        />
        <circle cx="100" cy="12" r="3" fill="none" stroke="#d4a853" strokeWidth="0.5">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 100 12"
            to="360 100 12"
            dur="8s"
            repeatCount="indefinite"
          />
        </circle>
        <circle cx="100" cy="12" r="1.5" fill="#d4a853" opacity="0.5">
          <animate
            attributeName="opacity"
            values="0.3;0.8;0.3"
            dur="3s"
            repeatCount="indefinite"
          />
        </circle>
        <circle cx="100" cy="12" r="8" fill="none" stroke="#d4a853" strokeWidth="0.3" strokeDasharray="2 4">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 100 12"
            to="-360 100 12"
            dur="12s"
            repeatCount="indefinite"
          />
        </circle>
        <line
          x1="120"
          y1="12"
          x2="200"
          y2="12"
          stroke="url(#lineGradRight)"
          strokeWidth="0.5"
        />
        <defs>
          <linearGradient id="lineGradLeft">
            <stop offset="0%" stopColor="#d4a853" stopOpacity="0" />
            <stop offset="100%" stopColor="#d4a853" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="lineGradRight">
            <stop offset="0%" stopColor="#d4a853" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#d4a853" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
