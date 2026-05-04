"use client"

export function NASALogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 110 92"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* NASA Meatball Logo - Simplified vector */}
      <defs>
        <clipPath id="circleClip">
          <circle cx="46" cy="46" r="44" />
        </clipPath>
      </defs>
      
      {/* Main circle - blue background */}
      <circle cx="46" cy="46" r="44" fill="#0B3D91" />
      
      {/* Stars */}
      <g fill="#FFFFFF">
        <circle cx="20" cy="18" r="1.5" />
        <circle cx="72" cy="22" r="1.5" />
        <circle cx="14" cy="35" r="1" />
        <circle cx="75" cy="55" r="1.2" />
        <circle cx="25" cy="70" r="1" />
        <circle cx="68" cy="72" r="1.3" />
        <circle cx="55" cy="15" r="1" />
        <circle cx="35" cy="78" r="1" />
        <circle cx="78" cy="38" r="1" />
      </g>
      
      {/* Orbit ring */}
      <ellipse
        cx="46"
        cy="46"
        rx="38"
        ry="14"
        fill="none"
        stroke="#FC3D21"
        strokeWidth="3"
        transform="rotate(-25 46 46)"
        clipPath="url(#circleClip)"
      />
      
      {/* NASA Text */}
      <text
        x="46"
        y="55"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="22"
        fontWeight="bold"
        fontFamily="Arial Black, Arial, sans-serif"
        letterSpacing="1"
      >
        NASA
      </text>
      
      {/* Red chevron/vector */}
      <path
        d="M 8 46 Q 46 20 84 46"
        fill="none"
        stroke="#FC3D21"
        strokeWidth="4"
        strokeLinecap="round"
        clipPath="url(#circleClip)"
      />
    </svg>
  )
}

export function NASAWordmark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 40"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="0"
        y="32"
        fill="currentColor"
        fontSize="36"
        fontWeight="bold"
        fontFamily="Arial Black, Arial, sans-serif"
        letterSpacing="8"
      >
        NASA
      </text>
    </svg>
  )
}
