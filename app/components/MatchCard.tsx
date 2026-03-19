export default function MatchCard() {
  return (
    <div className="bg-white rounded-xl p-4 shadow-[6px_6px_12px_#b8d4f0,-6px_-6px_12px_#ffffff] border border-sky-100 hover:shadow-[8px_8px_16px_#b8d4f0,-8px_-8px_16px_#ffffff] transition-all duration-300">
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-bold text-black uppercase tracking-wide">La Liga</p>
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-red-500 text-white shadow-[2px_2px_4px_#b8d4f0,-2px_-2px_4px_#ffffff]">
          <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
          LIVE
        </span>
      </div>

      <h2 className="text-lg font-bold text-black mb-2">
        Barcelona vs Real Madrid
      </h2>

      <div className="flex items-center justify-between">
        <div className="text-3xl font-black text-black">2 - 1</div>
        <div className="text-sm font-semibold text-black bg-sky-50 px-2 py-1 rounded-lg shadow-[inset_2px_2px_4px_#b8d4f0,inset_-2px_-2px_4px_#ffffff]">90'</div>
      </div>
    </div>
  );
}