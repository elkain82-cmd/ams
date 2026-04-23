interface AmsLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  variant?: "primary" | "white";
}

export function AmsLogo({ size = "md", showText = true, variant = "primary" }: AmsLogoProps) {
  const dimensions = {
    sm: { logo: 32, text: "text-base" },
    md: { logo: 48, text: "text-xl" },
    lg: { logo: 64, text: "text-2xl" }
  };

  const colors = {
    primary: {
      main: "#2A4B9B",
      accent: "#1FC5A8",
      text: "#2A4B9B"
    },
    white: {
      main: "#FFFFFF",
      accent: "#FFFFFF",
      text: "#FFFFFF"
    }
  };

  const dim = dimensions[size];
  const color = colors[variant];

  return (
    <div className="flex items-center gap-3">
      {/* Logo SVG - H with network nodes */}
      <svg
        width={dim.logo}
        height={dim.logo}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Central Hub Node */}
        <circle cx="32" cy="32" r="5" fill={color.accent} />
        
        {/* Connection Lines */}
        <line x1="32" y1="32" x2="12" y2="12" stroke={color.main} strokeWidth="2" opacity="0.6" />
        <line x1="32" y1="32" x2="52" y2="12" stroke={color.main} strokeWidth="2" opacity="0.6" />
        <line x1="32" y1="32" x2="12" y2="52" stroke={color.main} strokeWidth="2" opacity="0.6" />
        <line x1="32" y1="32" x2="52" y2="52" stroke={color.main} strokeWidth="2" opacity="0.6" />
        <line x1="32" y1="32" x2="8" y2="32" stroke={color.main} strokeWidth="2" opacity="0.6" />
        <line x1="32" y1="32" x2="56" y2="32" stroke={color.main} strokeWidth="2" opacity="0.6" />
        
        {/* Outer Nodes */}
        <circle cx="12" cy="12" r="3" fill={color.main} />
        <circle cx="52" cy="12" r="3" fill={color.main} />
        <circle cx="12" cy="52" r="3" fill={color.main} />
        <circle cx="52" cy="52" r="3" fill={color.main} />
        <circle cx="8" cy="32" r="3" fill={color.main} />
        <circle cx="56" cy="32" r="3" fill={color.main} />
        
        {/* H Letter Shape overlaid */}
        <path
          d="M 20 18 L 20 46 M 20 32 L 44 32 M 44 18 L 44 46"
          stroke={color.main}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
      
      {showText && (
        <div className="flex flex-col">
          <span 
            className={`${dim.text} tracking-tight`}
            style={{ color: color.text, fontWeight: 600 }}
          >
            AMS
          </span>
          {size !== "sm" && (
            <span className="text-xs text-muted-foreground">
              한영DS 그룹웨어
            </span>
          )}
        </div>
      )}
    </div>
  );
}

