import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const alertVariants = cva(
  "group/alert lamp-housing relative grid w-full rounded-xl p-2.5 text-center text-[15px] has-data-[slot=alert-action]:pr-18 *:[svg]:absolute *:[svg]:top-5.5 *:[svg]:left-5.5 *:[svg]:z-1 *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "*:data-[slot=alert-title]:lamp-ready *:[svg]:text-foreground",
        destructive: "*:data-[slot=alert-title]:lamp-failed",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      data-lit="true"
      className={cn(
        "lamp group-has-[>svg]/alert:px-9 [&_a]:underline [&_a]:underline-offset-3",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "px-3 pt-2 pb-0.5 text-balance [&_a]:underline [&_a]:underline-offset-3 [&_p:not(:last-child)]:mb-4",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("absolute top-1.5 right-3", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
