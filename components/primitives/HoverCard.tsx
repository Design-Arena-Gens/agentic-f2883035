import * as HoverCardPrimitive from "@radix-ui/react-hover-card";
import { clsx } from "clsx";

export const HoverCard = HoverCardPrimitive.Root;
export const HoverCardTrigger = HoverCardPrimitive.Trigger;

type HoverCardContentProps = React.ComponentPropsWithoutRef<typeof HoverCardPrimitive.Content>;

export function HoverCardContent({ className, ...props }: HoverCardContentProps) {
  return (
    <HoverCardPrimitive.Portal>
      <HoverCardPrimitive.Content
        className={clsx(
          "rounded-2xl border border-slate-800 bg-slate-900/95 p-4 text-slate-200 shadow-xl shadow-slate-950/50 backdrop-blur-lg will-change-[transform,opacity]",
          className
        )}
        sideOffset={12}
        {...props}
      />
    </HoverCardPrimitive.Portal>
  );
}
