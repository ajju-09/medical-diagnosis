import { cn } from "@/lib/utils";

export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
      className={cn("h-6 w-6", props.className)}
    >
      <path d="M12 2a4.5 4.5 0 0 0-4.5 4.5c0 1.25.51 2.38 1.34 3.16" />
      <path d="M12 2a4.5 4.5 0 0 1 4.5 4.5c0 1.25-.51 2.38-1.34 3.16" />
      <path d="M12 20a4.5 4.5 0 0 1-4.5-4.5c0-1.25.51-2.38 1.34-3.16" />
      <path d="M12 20a4.5 4.5 0 0 0 4.5-4.5c0-1.25-.51-2.38-1.34-3.16" />
      <path d="M8.84 6.66a4.5 4.5 0 0 0-4.34 7.68" />
      <path d="M15.16 6.66a4.5 4.5 0 0 1 4.34 7.68" />
      <path d="M8.84 17.34a4.5 4.5 0 0 1-4.34-7.68" />
      <path d="M15.16 17.34a4.5 4.5 0 0 0 4.34-7.68" />
      <path d="M12 7v10" />
      <path d="M7 12h10" />
    </svg>
);
