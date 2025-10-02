import React from "react";
import "./GlitchText.css";

type Props = {
  children: string;
  /** 1 = default; higher values slow the animation (like on the site) */
  speed?: number;
  /** show the red/cyan shadows */
  enableShadows?: boolean;
  /** only glitch on hover (true) or always (false) */
  enableOnHover?: boolean;
  className?: string;
};

const GlitchText: React.FC<Props> = ({
                                       children,
                                       speed = 1,
                                       enableShadows = true,
                                       enableOnHover = true,
                                       className = "",
                                     }) => {
  const inlineStyles = {
    // @ts-expect-error  CSS custom props
    "--after-duration": `${speed * 3}s`,
    "--before-duration": `${speed * 2}s`,
    "--after-shadow": enableShadows ? "-5px 0 red" : "none",
    "--before-shadow": enableShadows ? "5px 0 cyan" : "none",
  } as React.CSSProperties;

  const hoverClass = enableOnHover ? "enable-on-hover" : "";

  return (
      <div
          className={`glitch ${hoverClass} ${className}`}
          style={inlineStyles}
          data-text={children}
          role="heading"
          aria-level={1}
          aria-label={children}
      >
        {children}
      </div>
  );
};

export default GlitchText;
