import { useId } from "react";

import { cn } from "@/lib/utils";

// manga impact burst with a play symbol, followed by the slanted wordmark
export const Logo = ({ className }) => {
  const gradientId = useId();

  return (
    <svg
      viewBox="0 0 326 50"
      role="img"
      aria-label="Animeesh"
      className={cn("group/logo h-auto w-36", className)}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdba74" />
          <stop offset="1" stopColor="#f97316" />
        </linearGradient>
      </defs>
      <path
        d="M35.9 2.5L33.1 16.2L41.4 16.4L37.0 24.5L47.7 35.4L33.8 33.1L32.6 41.3L25.5 37.0L17.9 49.0L16.9 33.8L7.3 32.0L13.0 25.5L1.4 18.5L16.2 16.9L18.1 8.4L24.5 13.0Z"
        fill={`url(#${gradientId})`}
        className="origin-center transition-transform duration-300 [transform-box:fill-box] group-hover/logo:rotate-45"
      />
      <path d="M20.5 17.5L33 25L20.5 32.5Z" fill="#18181b" />
      <g transform="translate(62 5) skewX(-10)">
        <g fill="#fafafa">
          <path
            fillRule="evenodd"
            d="M0 40L13 0H25L38 40H28L25.6 32H12.4L10 40ZM15 24H23L19 10.5Z"
          />
          <path d="M42 40V0H52L64 20V0H74V40H64L52 20V40Z" />
          <path d="M79 0H89V40H79Z" />
          <path d="M94 40V0H104L114 17L124 0H134V40H124V18L114 34L104 18V40Z" />
        </g>
        <g fill={`url(#${gradientId})`}>
          <path d="M139 0H165V9H149V15.5H162V24.5H149V31H165V40H139Z" />
          <path d="M169 0H195V9H179V15.5H192V24.5H179V31H195V40H169Z" />
          <path d="M205 0H227V9H209V15.5H221L227 21.5V34L221 40H199V31H217V24.5H205L199 18.5V6Z" />
          <path d="M231 0H241V15.5H253V0H263V40H253V24.5H241V40H231Z" />
        </g>
      </g>
    </svg>
  );
};
