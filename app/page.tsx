import MatchCard from "@/components/MatchCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-sky-200 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center bg-white rounded-2xl p-6 shadow-[8px_8px_16px_#b8d4f0,-8px_-8px_16px_#ffffff] border border-sky-100">
            <h1 className="text-3xl font-bold text-black">
              ⚡ Sports Tracker
            </h1>
            <button className="px-6 py-3 bg-white text-black font-bold rounded-xl shadow-[4px_4px_8px_#b8d4f0,-4px_-4px_8px_#ffffff] hover:shadow-[6px_6px_12px_#b8d4f0,-6px_-6px_12px_#ffffff] transition-all duration-300 border border-sky-100">
              + Add Team
            </button>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Your Teams */}
          <div className="bg-white rounded-2xl p-6 shadow-[8px_8px_16px_#b8d4f0,-8px_-8px_16px_#ffffff] border border-sky-100 col-span-1">
            <h2 className="text-xl font-bold mb-4 text-black">🏆 Your Teams</h2>
            <div className="flex flex-wrap gap-3">
              {["RCB", "BARCA", "FC GOA"].map((team) => (
                <div
                  key={team}
                  className="px-4 py-2 bg-white text-black font-bold rounded-lg shadow-[3px_3px_6px_#b8d4f0,-3px_-3px_6px_#ffffff] border border-sky-100"
                >
                  {team}
                </div>
              ))}
            </div>
          </div>

          {/* Live Matches */}
          <div className="bg-white rounded-2xl p-6 shadow-[8px_8px_16px_#b8d4f0,-8px_-8px_16px_#ffffff] border border-sky-100 col-span-1 md:col-span-2">
            <h2 className="text-xl font-bold mb-4 text-black">🔴 Live Matches</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <MatchCard />
              <MatchCard />
            </div>
          </div>

          {/* Standings */}
          <div className="bg-white rounded-2xl p-6 shadow-[8px_8px_16px_#b8d4f0,-8px_-8px_16px_#ffffff] border border-sky-100 col-span-1 md:col-span-2 lg:col-span-3">
            <h2 className="text-xl font-bold mb-4 text-black">📊 Standings</h2>
            <div className="bg-sky-50 rounded-xl p-4 shadow-[inset_4px_4px_8px_#b8d4f0,inset_-4px_-4px_8px_#ffffff]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-sky-200">
                    <th className="text-left py-2 font-bold text-black">#</th>
                    <th className="text-left py-2 font-bold text-black">Team</th>
                    <th className="text-right py-2 font-bold text-black">Pts</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-sky-50 transition-colors">
                    <td className="py-3 font-bold text-black">1</td>
                    <td className="py-3 font-semibold text-black">Barcelona</td>
                    <td className="py-3 text-right font-bold text-black">65</td>
                  </tr>
                  <tr className="hover:bg-sky-50 transition-colors">
                    <td className="py-3 font-bold text-black">2</td>
                    <td className="py-3 font-semibold text-black">Real Madrid</td>
                    <td className="py-3 text-right font-bold text-black">62</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}