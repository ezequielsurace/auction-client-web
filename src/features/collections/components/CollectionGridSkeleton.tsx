export function CollectionGridSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="border-4 border-black bg-[#0f0f1e] shadow-[8px_8px_0_0_#000] overflow-hidden animate-pulse"
        >
          <div className="aspect-square border-b-4 border-black bg-[#2a2a3e]" />
          <div className="p-4 space-y-3">
            <div className="h-4 bg-[#2a2a3e] w-4/5 rounded-none" />
            <div className="border-2 border-[#2a2a3e] bg-[#1b1b2f] px-3 py-2">
              <div className="h-3 bg-[#2a2a3e] w-1/2 rounded-none" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <div className="h-3 bg-[#2a2a3e] w-12 rounded-none" />
                <div className="h-3 bg-[#2a2a3e] w-10 rounded-none" />
              </div>
              <div className="border-2 border-[#2a2a3e] bg-[#2a2a3e]/10 px-3 py-2">
                <div className="h-4 bg-[#2a2a3e] w-full rounded-none" />
              </div>
            </div>
            <div className="border-2 border-[#2a2a3e] bg-[#1b1b2f] px-3 py-2">
              <div className="h-4 bg-[#2a2a3e] w-2/3 rounded-none" />
            </div>
            <div className="h-12 bg-[#2a2a3e] rounded-none border-4 border-black" />
          </div>
        </div>
      ))}
    </div>
  );
}
