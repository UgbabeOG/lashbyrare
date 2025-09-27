import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <title>Lash by Rare Logo</title>
      <text
        x="50%"
        y="55%"
        dominantBaseline="middle"
        textAnchor="middle"
        fontSize="80"
        fontWeight="bold"
        fill="currentColor"
        className="font-headline"
      >
        R
      </text>
      <path d="M20 30 C 40 15, 60 15, 80 30" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    </svg>
  ),
};
