import { Skeleton } from "@/components/ui/skeleton";

export const CarouselLoader = () => {
  return (
    <div className="h-full w-full bg-zinc-900">
      <div className="mx-auto flex h-full max-w-[1348px] flex-col justify-end gap-4 px-4 pb-12 md:justify-center md:pb-0 lg:px-6">
        <Skeleton className="h-12 w-3/4 max-w-xl bg-zinc-800" />
        <Skeleton className="h-7 w-60 rounded-full bg-zinc-800" />
        <Skeleton className="hidden h-16 w-full max-w-lg bg-zinc-800 md:block" />
        <Skeleton className="h-11 w-64 rounded-full bg-zinc-800" />
      </div>
    </div>
  );
};
