"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const Navbar = ({
  isConnected,
  account,
  chainId,
  onConnect,
}: {
  isConnected: boolean;
  account?: string;
  chainId?: number;
  onConnect: () => void;
}) => {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", path: "/" },
    { name: "Record", path: "/log" },
    { name: "Profile", path: "/profile" },
    { name: "Leaderboard", path: "/leaderboard" },
  ];

  return (
    <nav className="glass-strong border-b border-neon-cyan/20 sticky top-0 z-50 backdrop-blur-xl">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="text-4xl group-hover:scale-110 transition-transform animate-neon-pulse">
                ⚡
              </div>
              <div className="absolute inset-0 bg-neon-cyan/20 rounded-full blur-xl -z-10"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold neon-text text-neon-cyan">
                EnergyVault
              </h1>
              <p className="text-xs text-neon-purple/60">FHEVM Powered</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`px-4 py-2 rounded-lg font-medium transition-all relative overflow-hidden ${
                  pathname === item.path
                    ? "text-neon-cyan neon-text"
                    : "text-gray-300 hover:text-neon-cyan"
                }`}
              >
                {pathname === item.path && (
                  <div className="absolute inset-0 bg-neon-cyan/10 border border-neon-cyan/30 rounded-lg"></div>
                )}
                <span className="relative z-10">{item.name}</span>
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            {isConnected ? (
              <div className="flex items-center space-x-3 glass px-4 py-2 rounded-lg border border-neon-green/30">
                <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse shadow-lg shadow-neon-green/50"></div>
                <div className="text-sm">
                  <p className="font-mono font-semibold text-neon-green">
                    {account?.slice(0, 6)}...{account?.slice(-4)}
                  </p>
                  <p className="text-xs text-gray-400">Chain: {chainId}</p>
                </div>
              </div>
            ) : (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  console.log("[Navbar] Connect button clicked");
                  onConnect();
                }}
                className="px-6 py-3 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink text-white rounded-lg font-semibold shadow-lg hover:shadow-xl hover:shadow-neon-cyan/50 transition-all neon-glow border border-neon-cyan/50 cursor-pointer"
              >
                Connect Wallet
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden mt-4 flex space-x-2 overflow-x-auto">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`px-3 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all ${
                pathname === item.path
                  ? "text-neon-cyan neon-text"
                  : "text-gray-300 hover:text-neon-cyan"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

