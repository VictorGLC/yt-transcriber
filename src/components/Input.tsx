export default function Input() {
    return (
        <div className="flex mt-20 items-center gap-3">
            <input 
                placeholder="Cole o link ou texto aqui..."
                className="flex-1 bg-zinc-800 border border-zinc-700 p-3 rounded-lg focus:outline-none 
                focus:ring-2focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder:text-zinc-500 text-white"
            />
            <button className="cursor-pointer bg-green-600 hover:bg-green-500 active:scale-95 px-6 py-3
                rounded-lg text-white font-semibold transition-all shadow-lg shadow-green-900/20">
                Transcrever
            </button>
        </div>
    );
}