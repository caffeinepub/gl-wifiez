import { useEffect } from 'react';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useWifiReadings';
import LoginButton from './components/auth/LoginButton';
import ProfileSetupModal from './components/auth/ProfileSetupModal';
import DashboardShell from './components/layout/DashboardShell';
import CurrentWifiCard from './components/wifi/CurrentWifiCard';
import NetworkStrengthViewer from './components/wifi/NetworkStrengthViewer';
import { Sparkles } from 'lucide-react';

export default function App() {
  const { identity, isInitializing } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-purple-500"></div>
          <p className="text-white/60">Loading gl.wifiez...</p>
        </div>
      </div>
    );
  }

  return (
    <DashboardShell>
      <header className="relative z-10 border-b border-white/10 bg-black/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="/assets/generated/glwifiez-icon.dim_512x512.png" 
              alt="gl.wifiez" 
              className="w-10 h-10"
            />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              gl.wifiez
            </h1>
            <Sparkles className="w-5 h-5 text-purple-400" />
          </div>
          <LoginButton />
        </div>
      </header>

      <main className="relative z-10 container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="text-center space-y-2 mb-8">
            <h2 className="text-3xl font-bold text-white">
              Network Dashboard
            </h2>
            <p className="text-white/60">
              Track your Wi-Fi signal strength over time
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <CurrentWifiCard />
            <NetworkStrengthViewer />
          </div>
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-black/50 backdrop-blur-sm mt-auto">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-white/40">
          <p>
            © {new Date().getFullYear()} gl.wifiez · Built with{' '}
            <span className="text-purple-400">♥</span> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'gl.wifiez'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>

      {showProfileSetup && <ProfileSetupModal />}
    </DashboardShell>
  );
}
