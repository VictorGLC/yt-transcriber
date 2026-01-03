export default function Container() {
    return (
        <div className="mt-8 p-1 bg-linear-to-b from-zinc-700 to-zinc-800 rounded-xl shadow-2xl">
          <div className="bg-zinc-800 rounded-lg overflow-hidden border border-zinc-700">
            <div className="px-4 py-2 bg-zinc-700/50 border-b border-zinc-700 flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Transcrição</span>
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-600"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-600"></div>
              </div>
            </div>

            {/* Área do Texto */}
            <div className="leading-relaxed min-h-120 p-6 text-zinc-300 selection:bg-blue-500/30">
              O texto da transcrição aparecerá aqui.
            </div>
          </div>
        </div>
    );
}