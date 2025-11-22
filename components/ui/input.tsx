import * as React from "react"
import { cn } from "@/lib/utils"

interface InputProps extends React.ComponentProps<"input"> {
  icon?: React.ElementType;
  error?: string;
}

function Input({ className, type, icon: Icon, error, ...props }: InputProps) {
  return (
    <div className="relative w-full">
      {Icon && (
        <Icon className={cn(
          "absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 z-10",
          error ? "text-destructive" : "text-form-icon-color"
        )} />
      )}
      <input
        type={type}
        data-slot="input"
        className={cn(
          "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-12 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 ",
          
          Icon && "pl-9",
          error && "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/50",
          className
        )}
        aria-invalid={!!error}
        {...props}
      />
    </div>
  )
}

export { Input }
