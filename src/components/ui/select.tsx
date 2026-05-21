import * as React from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

const Select = React.forwardRef<HTMLSelectElement, React.ComponentProps<"select">>(
  ({ className, children, ...props }, ref) => (
    <div className="relative">
      <select
        className={cn(
          "flex h-12 w-full appearance-none rounded-lg border border-brown/15 bg-white/80 px-4 pr-10 text-sm text-black shadow-sm transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20",
          className,
        )}
        ref={ref}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-brown/50" />
    </div>
  ),
);
Select.displayName = "Select";

export { Select };
