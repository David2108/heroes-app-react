import * as React from "react"
import { Progress as ProgressPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Progress({
  className,
  value,
  activeColor = 'bg-primary',
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> & {activeColor?: string}) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        "relative flex h-0.5 w-full items-center overflow-x-hidden rounded-none bg-muted",
        className
      )}
      {...props}
    >
      {/* cn() -> Es una función de tailwind para unir clases */}
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(activeColor, " size-full flex-1 transition-all")}
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress }
