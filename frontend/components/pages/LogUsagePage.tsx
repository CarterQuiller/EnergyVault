"use client";

import { useFhevm } from "@/fhevm/useFhevm";
import { useInMemoryStorage } from "@/hooks/useInMemoryStorage";
import { useMetaMaskEthersSigner } from "@/hooks/metamask/useMetaMaskEthersSigner";
import { useEnergyVault } from "@/hooks/useEnergyVault";
import { Navbar } from "@/components/Navbar";
import Link from "next/link";
import { useState } from "react";

export const LogUsagePage = () => {
  const { storage: fhevmDecryptionSignatureStorage } = useInMemoryStorage();
  const {
    provider,
    chainId,
    accounts,
    isConnected,
    connect,
    ethersSigner,
    ethersReadonlyProvider,
    sameChain,
    sameSigner,
    initialMockChains,
  } = useMetaMaskEthersSigner();

  const { instance: fhevmInstance } = useFhevm({
    provider,
    chainId,
    initialMockChains,
    enabled: true,
  });

  const energyVault = useEnergyVault({
    instance: fhevmInstance,
    fhevmDecryptionSignatureStorage,
    eip1193Provider: provider,
    chainId,
    ethersSigner,
    ethersReadonlyProvider,
    sameChain,
    sameSigner,
  });

  const [kwh, setKwh] = useState<string>("");
  const [noteCID, setNoteCID] = useState<string>("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async () => {
    if (!kwh || parseFloat(kwh) <= 0) {
      return;
    }

    await energyVault.recordEnergyUsage(parseFloat(kwh), noteCID);
    
    if (!energyVault.message.includes("Error")) {
      setShowSuccess(true);
      setKwh("");
      setNoteCID("");
      
      setTimeout(() => {
        setShowSuccess(false);
      }, 5000);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg relative overflow-hidden">
      <div className="fixed inset-0 grid-overlay opacity-20 animate-grid-pulse pointer-events-none"></div>
      
      <Navbar
        isConnected={isConnected}
        account={accounts?.[0]}
        chainId={chainId}
        onConnect={connect}
      />

      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="text-7xl mb-4 animate-float neon-text text-neon-cyan">⚡</div>
            <h1 className="text-5xl font-bold neon-text text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink mb-4">
              Record Energy Usage
            </h1>
            <p className="text-xl text-gray-400">
              Encrypt and record your daily energy contribution with privacy protection
            </p>
          </div>

          {/* Success Animation */}
          {showSuccess && (
            <div className="mb-8 glass-strong rounded-2xl p-8 shadow-2xl border-2 border-neon-green/50 animate-neon-glow">
              <div className="text-center space-y-4">
                <div className="text-6xl neon-text text-neon-green">🎉</div>
                <h3 className="text-3xl font-bold neon-text text-neon-green">Success!</h3>
                <p className="text-lg text-gray-300">
                  Your energy usage has been encrypted and recorded on-chain!
                </p>
                <div className="flex items-center justify-center space-x-2 text-sm text-gray-400">
                  <div className="w-3 h-3 bg-neon-cyan rounded-full animate-ping"></div>
                  <span>Energy flowing to the blockchain...</span>
                </div>
              </div>
            </div>
          )}

          {/* Input Form */}
          <div className="glass-strong rounded-3xl shadow-2xl p-8 border-2 border-neon-cyan/30 mb-8">
            {energyVault.hasLoggedToday ? (
              <div className="text-center space-y-6 py-12">
                <div className="text-8xl neon-text text-neon-green">✅</div>
                <h2 className="text-3xl font-bold neon-text text-neon-green">
                  Already Recorded Today!
                </h2>
                <p className="text-gray-400 text-lg">
                  You&apos;ve already submitted your energy usage for today.
                  <br />
                  Come back tomorrow to continue your contribution!
                </p>
                <div className="pt-4">
                  <Link
                    href="/profile"
                    className="inline-block px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-purple text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-neon-blue/50 transition-all neon-glow border border-neon-blue/50"
                  >
                    View My Profile
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-200 mb-6 flex items-center neon-text text-neon-purple">
                  <span className="text-4xl mr-3">📊</span>
                  Enter Your Data
                </h2>

                {/* kWh Input */}
                <div>
                  <label className="block text-lg font-semibold text-gray-300 mb-3">
                    Energy Generated (kWh) 🔋
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      max="10000"
                      value={kwh}
                      onChange={(e) => setKwh(e.target.value)}
                      className="w-full px-6 py-4 text-2xl bg-dark-card border-2 border-neon-cyan/30 rounded-xl focus:ring-4 focus:ring-neon-cyan/50 focus:border-neon-cyan text-gray-200 placeholder-gray-500 transition-all"
                      placeholder="0.00"
                      disabled={!fhevmInstance || energyVault.isLogging}
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl font-semibold">
                      kWh
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-gray-500">
                    💡 Enter the amount of energy you generated or used today
                  </p>
                </div>

                {/* Note CID Input */}
                <div>
                  <label className="block text-lg font-semibold text-gray-300 mb-3">
                    IPFS Note (Optional) 📝
                  </label>
                  <input
                    type="text"
                    value={noteCID}
                    onChange={(e) => setNoteCID(e.target.value)}
                    className="w-full px-6 py-4 bg-dark-card border-2 border-neon-cyan/30 rounded-xl focus:ring-4 focus:ring-neon-cyan/50 focus:border-neon-cyan text-gray-200 placeholder-gray-500 transition-all"
                    placeholder="Enter IPFS CID for photos or notes"
                    disabled={energyVault.isLogging}
                  />
                  <p className="mt-2 text-sm text-gray-500">
                    📸 Add photos or notes via IPFS (optional)
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  disabled={
                    !fhevmInstance ||
                    !kwh ||
                    parseFloat(kwh) <= 0 ||
                    energyVault.isLogging
                  }
                  className="w-full px-8 py-5 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink text-white rounded-xl font-bold text-xl shadow-lg hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-[1.02] relative overflow-hidden group neon-glow border border-neon-cyan/50"
                >
                  {energyVault.isLogging ? (
                    <span className="flex items-center justify-center space-x-3">
                      <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Processing...</span>
                    </span>
                  ) : (
                    <span className="relative z-10 flex items-center justify-center space-x-3">
                      <span>🔒</span>
                      <span>Submit (Encrypted)</span>
                    </span>
                  )}
                  <div className="absolute inset-0 bg-white/10 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                </button>

                {/* Status Message */}
                {energyVault.message && (
                  <div className="mt-4 p-4 glass rounded-lg border border-neon-blue/30">
                    <p className="text-sm text-gray-300 text-center">
                      {energyVault.message}
                    </p>
                  </div>
                )}

                {/* Info Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                  <div className="glass rounded-xl p-4 border border-neon-cyan/30">
                    <h4 className="font-semibold text-gray-200 mb-2 flex items-center neon-text text-neon-cyan">
                      <span className="mr-2">🔐</span>
                      Privacy Protected
                    </h4>
                    <p className="text-sm text-gray-400">
                      Your data is encrypted using FHEVM before being stored on-chain
                    </p>
                  </div>
                  <div className="glass rounded-xl p-4 border border-neon-purple/30">
                    <h4 className="font-semibold text-gray-200 mb-2 flex items-center neon-text text-neon-purple">
                      <span className="mr-2">⛓️</span>
                      Immutable Record
                    </h4>
                    <p className="text-sm text-gray-400">
                      Once submitted, your contribution is permanently recorded
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
