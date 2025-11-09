import * as SliderPrimitive from "@radix-ui/react-slider";
import { clsx } from "clsx";

type SliderProps = React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>;

export function Slider({ className, ...props }: SliderProps) {
  return (
    <SliderPrimitive.Root
      className={clsx(
        "relative flex h-5 w-full touch-none select-none items-center",
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-slate-700">
        <SliderPrimitive.Range className="absolute h-full bg-gradient-to-r from-primary to-emerald-400" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb className="block h-4 w-4 rounded-full border border-white/40 bg-white shadow-lg transition duration-150 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
    </SliderPrimitive.Root>
  );
}
