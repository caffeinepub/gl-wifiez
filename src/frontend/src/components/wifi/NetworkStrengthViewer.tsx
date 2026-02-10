import { useState } from 'react';
import { useGetReadings, useAddReading, useClearReadings } from '../../hooks/useWifiReadings';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Alert, AlertDescription } from '../ui/alert';
import { validateWifiReading } from '../../lib/validation/wifiReading';
import { Activity, Plus, Trash2, Info, TrendingUp } from 'lucide-react';
import { Progress } from '../ui/progress';
import { ScrollArea } from '../ui/scroll-area';

export default function NetworkStrengthViewer() {
  const { identity } = useInternetIdentity();
  const { data: readings, isLoading } = useGetReadings();
  const addReading = useAddReading();
  const clearReadings = useClearReadings();

  const [ssid, setSsid] = useState('');
  const [strength, setStrength] = useState('');
  const [security, setSecurity] = useState('WPA2');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const validation = validateWifiReading(ssid, strength);
    if (!validation.valid) {
      setError(validation.error || 'Invalid input');
      return;
    }

    try {
      await addReading.mutateAsync({
        timestamp: BigInt(Date.now() * 1_000_000),
        networks: [
          {
            ssid: ssid.trim(),
            signalStrength: parseFloat(strength),
            security: security,
          },
        ],
      });
      setSsid('');
      setStrength('');
      setSecurity('WPA2');
    } catch (err: any) {
      setError(err.message || 'Failed to add reading');
    }
  };

  const handleClear = async () => {
    if (window.confirm('Are you sure you want to clear all readings?')) {
      try {
        await clearReadings.mutateAsync();
      } catch (err: any) {
        setError(err.message || 'Failed to clear readings');
      }
    }
  };

  if (!identity) {
    return (
      <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-white/10 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Activity className="w-5 h-5 text-purple-400" />
            Network Strength Viewer
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Alert className="bg-purple-500/10 border-purple-500/20">
            <Info className="h-4 w-4 text-purple-400" />
            <AlertDescription className="text-white/80">
              Please log in to add and track Wi-Fi readings.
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
          <Activity className="w-5 h-5 text-purple-400" />
          Network Strength Viewer
          <TrendingUp className="w-4 h-4 text-blue-400 ml-auto" />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="ssid" className="text-white">
              Network Name (SSID)
            </Label>
            <Input
              id="ssid"
              value={ssid}
              onChange={(e) => setSsid(e.target.value)}
              placeholder="e.g., MyHomeWiFi"
              className="bg-white/5 border-white/20 text-white placeholder:text-white/40"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="strength" className="text-white">
              Signal Strength (0-100)
            </Label>
            <Input
              id="strength"
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={strength}
              onChange={(e) => setStrength(e.target.value)}
              placeholder="e.g., 75"
              className="bg-white/5 border-white/20 text-white placeholder:text-white/40"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="security" className="text-white">
              Security Type
            </Label>
            <Input
              id="security"
              value={security}
              onChange={(e) => setSecurity(e.target.value)}
              placeholder="e.g., WPA2, WPA3"
              className="bg-white/5 border-white/20 text-white placeholder:text-white/40"
            />
          </div>

          {error && (
            <Alert className="bg-red-500/10 border-red-500/20">
              <AlertDescription className="text-red-400">{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex gap-2">
            <Button
              type="submit"
              disabled={addReading.isPending}
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-0"
            >
              {addReading.isPending ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                  Adding...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Reading
                </>
              )}
            </Button>
            {readings && readings.length > 0 && (
              <Button
                type="button"
                onClick={handleClear}
                disabled={clearReadings.isPending}
                variant="outline"
                className="border-red-500/20 text-red-400 hover:bg-red-500/10"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            )}
          </div>
        </form>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-white/80 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Reading History
          </h3>
          {isLoading ? (
            <div className="text-center py-8 text-white/60">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-purple-500"></div>
            </div>
          ) : readings && readings.length > 0 ? (
            <ScrollArea className="h-[300px] rounded-md border border-white/10 bg-black/20 p-4">
              <div className="space-y-3">
                {[...readings].reverse().map((reading, idx) => {
                  const network = reading.networks[0];
                  const date = new Date(Number(reading.timestamp) / 1_000_000);
                  return (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-white">{network.ssid}</p>
                        <p className="text-xs text-white/60">
                          {date.toLocaleString()}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <Progress 
                          value={network.signalStrength} 
                          className="h-2 bg-white/10"
                        />
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-white/80">
                            {network.signalStrength.toFixed(1)}%
                          </span>
                          <span className="text-white/60">{network.security}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          ) : (
            <div className="text-center py-8 text-white/60 border border-white/10 rounded-lg bg-black/20">
              <Activity className="w-12 h-12 mx-auto mb-2 opacity-40" />
              <p>No readings yet</p>
              <p className="text-sm mt-1">Add your first reading above</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
