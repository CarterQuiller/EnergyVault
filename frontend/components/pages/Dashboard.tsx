"use client";

import { useFhevm } from "@/fhevm/useFhevm";
import { useInMemoryStorage } from "@/hooks/useInMemoryStorage";
import { useMetaMaskEthersSigner } from "@/hooks/metamask/useMetaMaskEthersSigner";
import { useEnergyVault } from "@/hooks/useEnergyVault";
import { Navbar } from "@/components/Navbar";
import { StatsCard } from "@/components/StatsCard";
import { ConnectWalletPrompt } from "@/components/ConnectWalletPrompt";
import Link from "next/link";
import { useEffect, useState } from "react";

export const Dashboard = () => {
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

  const {
    instance: fhevmInstance,
    status: fhevmStatus,
  } = useFhevm({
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

  const [decryptedUserTotal, setDecryptedUserTotal] = useState<string>("0");
  const [decryptedGlobalTotal, setDecryptedGlobalTotal] = useState<string>("0");

  // Auto decrypt when handle is available but not decrypted yet
  useEffect(() => {
    if (
      energyVault.totalKwhHandle &&
      !energyVault.clearTotalKwh &&
      !energyVault.isDecrypting &&
      fhevmInstance &&
      energyVault.decryptUserTotalKwh &&
      isConnected
    ) {
      // Add a small delay to avoid race conditions
      const timer = setTimeout(() => {
        energyVault.decryptUserTotalKwh();
      }, 500);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    energyVault.totalKwhHandle,
    energyVault.clearTotalKwh,
    energyVault.isDecrypting,
    fhevmInstance,
    energyVault.decryptUserTotalKwh,
    isConnected,
  ]);

  // Update decrypted values when they change
  useEffect(() => {
    if (energyVault.clearTotalKwh) {
      const value = Number(energyVault.clearTotalKwh.clear);
      setDecryptedUserTotal(value.toFixed(2));
    } else if (energyVault.totalKwhHandle) {
      // If handle exists but not decrypted yet, show loading or 0
      setDecryptedUserTotal(energyVault.isDecrypting ? "..." : "0");
    } else {
      setDecryptedUserTotal("0");
    }
  }, [energyVault.clearTotalKwh, energyVault.totalKwhHandle, energyVault.isDecrypting]);

  useEffect(() => {
    if (energyVault.clearGlobalTotalKwh) {
      const value = Number(energyVault.clearGlobalTotalKwh.clear);
      setDecryptedGlobalTotal(value.toFixed(2));
    } else {
      setDecryptedGlobalTotal("0");
    }
  }, [energyVault.clearGlobalTotalKwh]);

  return (
    <div className="min-h-screen bg-dark-bg relative overflow-hidden">
      {/* Animated grid overlay */}
      <div className="fixed inset-0 grid-overlay opacity-20 animate-grid-pulse pointer-events-none"></div>
      
      {/* Scan line effect */}
      <div className="fixed inset-0 bg-gradient-to-b from-transparent via-neon-cyan/5 to-transparent h-full w-full animate-scan-line pointer-events-none"></div>

      <Navbar
        isConnected={isConnected}
        account={accounts?.[0]}
        chainId={chainId}
        onConnect={connect}
      />

      <main className="container mx-auto px-4 py-8 relative z-10">
        {!isConnected ? (
          <ConnectWalletPrompt onConnect={connect} />
        ) : (
          <>
            {/* Quick Actions */}
            <div className="mb-8 flex justify-center">
              <Link
                href="/log"
                className="group relative overflow-hidden px-10 py-5 glass-strong rounded-2xl font-bold text-xl shadow-xl hover:shadow-2xl transition-all hover:scale-105 border border-neon-cyan/30"
              >
                <span className="relative z-10 flex items-center space-x-3 neon-text text-neon-cyan">
                  <span className="text-3xl">⚡</span>
                  <span>Record Energy Usage</span>
                </span>
                <div className="absolute inset-0 bg-neon-cyan/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </Link>
            </div>

            {/* Global Stats */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-gray-200 flex items-center neon-text text-neon-purple">
                  <span className="text-4xl mr-3">🌍</span>
                  Global Impact
                </h2>
                <button
                  onClick={async () => {
                    await energyVault.refreshUserTotalKwh();
                    await energyVault.refreshGlobalTotalKwh();
                    await energyVault.refreshTotalUsers();
                    await energyVault.refreshHasLoggedToday();
                    if (energyVault.totalKwhHandle && !energyVault.isDecrypting) {
                      await energyVault.decryptUserTotalKwh();
                    }
                  }}
                  disabled={energyVault.isRefreshing || energyVault.isDecrypting}
                  className="px-4 py-2 glass rounded-lg border border-neon-cyan/30 text-neon-cyan hover:border-neon-cyan/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm font-medium"
                >
                  {energyVault.isRefreshing || energyVault.isDecrypting ? "刷新中..." : "🔄 刷新数据"}
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatsCard
                  icon="⚡"
                  label="Total kWh Saved"
                  value={decryptedGlobalTotal || "0"}
                  color="cyan"
                  isLoading={energyVault.isRefreshing}
                />
                <StatsCard
                  icon="👥"
                  label="Active Contributors"
                  value={energyVault.totalUsers?.toString() || "0"}
                  color="purple"
                />
                <StatsCard
                  icon="🏆"
                  label="Your Total kWh"
                  value={decryptedUserTotal || "0"}
                  color="green"
                  isLoading={energyVault.isRefreshing}
                />
              </div>
            </div>

            {/* Today's Status */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-200 mb-6 flex items-center neon-text text-neon-pink">
                <span className="text-4xl mr-3">📅</span>
                Today&apos;s Status
              </h2>
              <div className="glass-strong rounded-2xl shadow-xl p-8 border-2 border-neon-purple/30">
                {energyVault.hasLoggedToday ? (
                  <div className="text-center space-y-4">
                    <div className="text-6xl neon-text text-neon-green">✅</div>
                    <h3 className="text-2xl font-bold text-neon-green neon-text">
                      Recorded Today!
                    </h3>
                    <p className="text-gray-400">
                      Great job! Come back tomorrow to continue your streak.
                    </p>
                  </div>
                ) : (
                  <div className="text-center space-y-4">
                    <div className="text-6xl animate-float neon-text text-neon-cyan">⚡</div>
                    <h3 className="text-2xl font-bold text-neon-cyan neon-text">
                      Ready to record today&apos;s energy?
                    </h3>
                    <p className="text-gray-400 mb-4">
                      Share your contribution to clean energy!
                    </p>
                    <Link
                      href="/log"
                      className="inline-block px-8 py-4 bg-gradient-to-r from-neon-cyan to-neon-purple text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-neon-cyan/50 transition-all neon-glow border border-neon-cyan/50"
                    >
                      Record Now
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link
                href="/profile"
                className="group glass rounded-2xl shadow-lg p-8 border-2 border-neon-green/30 hover:border-neon-green/50 transition-all hover:shadow-xl"
              >
                <div className="flex items-center space-x-4">
                  <div className="text-5xl group-hover:scale-110 transition-transform neon-text text-neon-green">
                    👤
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-200 mb-2">
                      My Profile
                    </h3>
                    <p className="text-gray-400">
                      View your energy journey and achievements
                    </p>
                  </div>
                </div>
              </Link>

              <Link
                href="/leaderboard"
                className="group glass rounded-2xl shadow-lg p-8 border-2 border-neon-blue/30 hover:border-neon-blue/50 transition-all hover:shadow-xl"
              >
                <div className="flex items-center space-x-4">
                  <div className="text-5xl group-hover:scale-110 transition-transform neon-text text-neon-blue">
                    🏆
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-200 mb-2">
                      Leaderboard
                    </h3>
                    <p className="text-gray-400">
                      See top contributors and rankings
                    </p>
                  </div>
                </div>
              </Link>
            </div>

            {/* FHEVM Status */}
            <div className="mt-8 text-center text-sm text-gray-500">
              <p>
                FHEVM Status:{" "}
                <span
                  className={`font-semibold neon-text ${
                    fhevmStatus === "ready"
                      ? "text-neon-green"
                      : fhevmStatus === "error"
                      ? "text-neon-pink"
                      : "text-neon-cyan"
                  }`}
                >
                  {fhevmStatus}
                </span>
              </p>
            </div>
          </>
        )}
      </main>

      {/* Decorative Elements */}
      <div className="fixed top-20 left-10 w-64 h-64 bg-neon-cyan/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="fixed bottom-20 right-10 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
    </div>
  );
};

