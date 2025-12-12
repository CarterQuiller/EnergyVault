"use client";

export const ConnectWalletPrompt = ({ onConnect }: { onConnect: () => void }) => {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
      <div className="text-center max-w-2xl mx-auto space-y-8">
        {/* Animated Energy Symbol */}
        <div className="relative inline-block">
          <div className="text-9xl animate-float neon-text text-neon-cyan">⚡</div>
          <div className="absolute inset-0 bg-neon-cyan/20 rounded-full blur-3xl animate-neon-glow -z-10"></div>
        </div>

        {/* Title */}
        <div className="space-y-4">
          <h1 className="text-6xl font-bold neon-text text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink">
            Welcome to EnergyVault
          </h1>
          <p className="text-2xl text-gray-300">
            Encrypted energy tracking on-chain
          </p>
          <p className="text-lg text-gray-400">
            Powered by FHEVM - Privacy-preserving blockchain technology
          </p>
        </div>

        {/* Connect Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            console.log("[ConnectWalletPrompt] Button clicked, calling onConnect");
            onConnect();
          }}
          className="group relative px-12 py-6 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink text-white rounded-2xl font-bold text-2xl shadow-2xl hover:shadow-3xl transition-all hover:scale-105 overflow-hidden neon-glow border border-neon-cyan/50 cursor-pointer"
        >
          <span className="relative z-10 flex items-center justify-center space-x-3">
            <span>🔗</span>
            <span>Connect Wallet</span>
          </span>
          <div className="absolute inset-0 bg-white/10 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
        </button>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="glass rounded-2xl p-6 border border-neon-cyan/30 hover:border-neon-cyan/50 transition-all group">
            <div className="text-5xl mb-3 neon-text text-neon-cyan">🔐</div>
            <h3 className="text-xl font-bold text-gray-200 mb-2">
              Privacy First
            </h3>
            <p className="text-gray-400 text-sm">
              Your data is encrypted using advanced FHEVM technology
            </p>
          </div>
          <div className="glass rounded-2xl p-6 border border-neon-purple/30 hover:border-neon-purple/50 transition-all group">
            <div className="text-5xl mb-3 neon-text text-neon-purple">⛓️</div>
            <h3 className="text-xl font-bold text-gray-200 mb-2">
              Immutable Records
            </h3>
            <p className="text-gray-400 text-sm">
              Your contributions are permanently recorded on blockchain
            </p>
          </div>
          <div className="glass rounded-2xl p-6 border border-neon-pink/30 hover:border-neon-pink/50 transition-all group">
            <div className="text-5xl mb-3 neon-text text-neon-pink">🌍</div>
            <h3 className="text-xl font-bold text-gray-200 mb-2">
              Global Impact
            </h3>
            <p className="text-gray-400 text-sm">
              Join a community making a difference for our planet
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

