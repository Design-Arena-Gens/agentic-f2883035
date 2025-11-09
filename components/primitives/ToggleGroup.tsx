import * as TogglePrimitive from "@radix-ui/react-toggle-group";
import { clsx } from "clsx";

export const ToggleGroup = TogglePrimitive.Root;

type ToggleGroupItemProps = React.ComponentPropsWithoutRef<typeof TogglePrimitive.Item>;

export function ToggleGroupItem({ className, ...props }: ToggleGroupItemProps) {
  return (
    <TogglePrimitive.Item
      className={clsx(
        "flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/40 px-3 py-1 text-xs font-semibold text-slate-300 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary data-[state=on]:border-primary data-[state=on]:bg-primary/20 data-[state=on]:text-primary",
        className
      )}
      {...props}
    />
  );
}
