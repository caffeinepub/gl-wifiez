import { useGetReadings } from '../../hooks/useWifiReadings';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Alert, AlertDescription } from '../ui/alert';
import { Wifi, Info, Sparkles } from 'lucide-react';
import { Progress } from '../ui/progress';

export default function CurrentWifiCard() {
  const { identity } = useInternetIdentity();
  const { data: readings, isLoading } = useGetReadings();

  const latestReading = readings && readings.length > 0 ? readings[readings.length - 1] : null;
  const latestNetwork = latestReading?.networks?.[0];

  if (!identity) {
    return (
      <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-white/10 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Wifi className="w-5 h-5 text-blue-400" />
            Current Wi-Fi
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Alert className="bg-blue-500/10 border-blue-500/20">
            <Info className="h-4 w-4 text-blue-400" />
            <AlertDescription className="text-white/80">
              Please log in to view and track your Wi-Fi readings.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-white/10 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Wifi className="w-5 h-5 text-blue-400" />
          Current Wi-Fi
          <Sparkles className="w-4 h-4 text-purple-400 ml-auto" />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert className="bg-purple-500/10 border-purple-500/20">
          <Info className="h-4 w-4 text-purple-400" />
          <AlertDescription className="text-white/80 text-sm">
            This app cannot automatically detect Wi-Fi details or passwords. All data is manually entered by you.
          </AlertDescription>
        </Alert>

        {isLoading ? (
          <div className="text-center py-8 text-white/60">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-purple-500 mb-2"></div>
            <p>Loading...</p>
          </div>
        ) : latestNetwork ? (
          <div className="space-y-4">
            <div>
              <p className="text-sm text-white/60 mb-1">Network Name (SSID)</p>
              <p className="text-xl font-semibold text-white">{latestNetwork.ssid}</p>
            </div>
            <div>
              <p className="text-sm text-white/60 mb-2">Signal Strength</p>
              <div className="space-y-2">
                <Progress 
                  value={latestNetwork.signalStrength} 
                  className="h-3 bg-white/10"
                />
                <p className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  {latestNetwork.signalStrength.toFixed(0)}%
                </p>
              </div>
            </div>
            {latestNetwork.security && (
              <div>
                <p className="text-sm text-white/60 mb-1">Security</p>
                <p className="text-white">{latestNetwork.security}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8 text-white/60">
            <Wifi className="w-12 h-12 mx-auto mb-2 opacity-40" />
            <p>No readings yet</p>
            <p className="text-sm mt-1">Add your first reading below</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
