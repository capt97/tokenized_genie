import { useState, useEffect, useRef } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Badge } from "./ui/badge";
import { AlertTriangle, Shield, Zap, Activity } from "lucide-react";

interface DataPoint {
  time: string;
  network: number;
  deviceIntel: number;
  crossChannel: number;
  timestamp: number;
}

interface FraudEvent {
  id: string;
  time: string;
  type: "network" | "deviceIntel" | "crossChannel";
  detected: boolean;
  amount: string;
  reason: string;
  timestamp: number;
}

interface TransactionBar {
  id: string;
  position: number; // 0 to 100 (percentage across screen)
  status: "normal" | "suspicious" | "fraud";
  amount: string;
  detectedBy: "network" | "deviceIntel" | "crossChannel" | null;
  speed: number;
  lane: number; // 0-4 for different vertical lanes
}

export function LiveDetectionChart() {
  const [data, setData] = useState<DataPoint[]>([
    { time: "00:00", network: 67, deviceIntel: 82, crossChannel: 92, timestamp: 0 },
    { time: "00:05", network: 65, deviceIntel: 81, crossChannel: 91, timestamp: 5 },
    { time: "00:10", network: 66, deviceIntel: 80, crossChannel: 89, timestamp: 10 },
    { time: "00:15", network: 68, deviceIntel: 83, crossChannel: 93, timestamp: 15 },
    { time: "00:20", network: 67, deviceIntel: 84, crossChannel: 94, timestamp: 20 },
  ]);

  const [fraudEvents, setFraudEvents] = useState<FraudEvent[]>([]);
  const [transactionBars, setTransactionBars] = useState<TransactionBar[]>([]);
  const [liveTransactionCount, setLiveTransactionCount] = useState(12847);
  const [detectedFraudCount, setDetectedFraudCount] = useState(342);
  const timeCounter = useRef(25);
  const eventCounter = useRef(0);
  const transactionCounter = useRef(0);

  const fraudReasons = [
    "Velocity spike detected",
    "Dormant token reactivation",
    "Geo-location mismatch",
    "Device fingerprint anomaly",
    "Merchant risk pattern",
    "Cross-channel velocity breach",
    "3AM transaction pattern",
    "Multi-token same device",
    "Suspicious merchant category",
    "Card testing pattern",
  ];

  const amounts = ["$2,499", "$1,850", "$499", "$299", "$3,200", "$850", "$1,200", "$675", "$199", "$425"];

  // Update transaction bars animation
  useEffect(() => {
    const animationInterval = setInterval(() => {
      setTransactionBars((prev) => {
        // Move existing bars
        const updated = prev
          .map((bar) => ({
            ...bar,
            position: bar.position + bar.speed,
          }))
          .filter((bar) => bar.position <= 105); // Remove bars that have passed through

        // Randomly add new bars
        if (Math.random() > 0.3) {
          const newBar: TransactionBar = {
            id: `txn-${transactionCounter.current++}`,
            position: -5,
            status: Math.random() > 0.95 ? "fraud" : Math.random() > 0.85 ? "suspicious" : "normal",
            amount: amounts[Math.floor(Math.random() * amounts.length)],
            detectedBy: null,
            speed: 0.8 + Math.random() * 0.4, // Speed between 0.8 and 1.2
            lane: Math.floor(Math.random() * 5),
          };

          // Determine which system detects fraud
          if (newBar.status === "fraud") {
            const rand = Math.random();
            if (rand > 0.7) {
              newBar.detectedBy = "crossChannel";
            } else if (rand > 0.4) {
              newBar.detectedBy = "deviceIntel";
            } else {
              newBar.detectedBy = "network";
            }
          }

          updated.push(newBar);
        }

        return updated;
      });
    }, 50); // Update every 50ms for smooth animation

    return () => clearInterval(animationInterval);
  }, []);

  // Update detection performance data
  useEffect(() => {
    const interval = setInterval(() => {
      // Generate new detection rates with slight variations
      const networkRate = 65 + Math.random() * 4;
      const deviceIntelRate = 80 + Math.random() * 6;
      const crossChannelRate = 89 + Math.random() * 6;

      const minutes = timeCounter.current;
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      const timeStr = `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;

      const newPoint: DataPoint = {
        time: timeStr,
        network: Number(networkRate.toFixed(1)),
        deviceIntel: Number(deviceIntelRate.toFixed(1)),
        crossChannel: Number(crossChannelRate.toFixed(1)),
        timestamp: minutes,
      };

      setData((prev) => {
        const updated = [...prev, newPoint];
        // Keep only last 20 points for smooth scrolling
        if (updated.length > 20) {
          return updated.slice(-20);
        }
        return updated;
      });

      // Simulate transactions
      setLiveTransactionCount((prev) => prev + Math.floor(Math.random() * 15) + 5);

      // Randomly generate fraud events
      if (Math.random() > 0.65) {
        const rand = Math.random();
        let detectedBy: "network" | "deviceIntel" | "crossChannel";

        if (rand > 0.7) {
          detectedBy = "crossChannel";
        } else if (rand > 0.4) {
          detectedBy = "deviceIntel";
        } else {
          detectedBy = "network";
        }

        const newEvent: FraudEvent = {
          id: `fraud-${eventCounter.current++}`,
          time: timeStr,
          type: detectedBy,
          detected: true,
          amount: amounts[Math.floor(Math.random() * amounts.length)],
          reason: fraudReasons[Math.floor(Math.random() * fraudReasons.length)],
          timestamp: minutes,
        };

        setFraudEvents((prev) => {
          const updated = [newEvent, ...prev];
          return updated.slice(0, 10);
        });

        setDetectedFraudCount((prev) => prev + 1);
      }

      timeCounter.current += 5;
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getBarColor = (status: string, detectedBy: string | null) => {
    if (status === "fraud") {
      switch (detectedBy) {
        case "crossChannel":
          return "bg-primary border-primary shadow-lg shadow-primary/50";
        case "deviceIntel":
          return "bg-amber-500 border-amber-600 shadow-lg shadow-amber-500/50";
        case "network":
          return "bg-red-500 border-red-600 shadow-lg shadow-red-500/50";
        default:
          return "bg-red-500 border-red-600";
      }
    } else if (status === "suspicious") {
      return "bg-yellow-400 border-yellow-500";
    }
    return "bg-green-500 border-green-600";
  };

  const getBarLabel = (status: string, detectedBy: string | null) => {
    if (status === "fraud") {
      switch (detectedBy) {
        case "crossChannel":
          return "🛡️ BLOCKED";
        case "deviceIntel":
          return "⚡ BLOCKED";
        case "network":
          return "🚨 BLOCKED";
        default:
          return "BLOCKED";
      }
    } else if (status === "suspicious") {
      return "⚠️";
    }
    return "✓";
  };

  const getEventColor = (type: "network" | "deviceIntel" | "crossChannel") => {
    switch (type) {
      case "crossChannel":
        return "bg-primary/10 border-primary/30 text-primary";
      case "deviceIntel":
        return "bg-amber-50 border-amber-200 text-amber-700";
      case "network":
        return "bg-red-50 border-red-200 text-red-700";
    }
  };

  const getEventIcon = (type: "network" | "deviceIntel" | "crossChannel") => {
    switch (type) {
      case "crossChannel":
        return <Shield className="w-4 h-4" />;
      case "deviceIntel":
        return <Zap className="w-4 h-4" />;
      case "network":
        return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const getEventLabel = (type: "network" | "deviceIntel" | "crossChannel") => {
    switch (type) {
      case "crossChannel":
        return "Cross-Channel Detection";
      case "deviceIntel":
        return "Device Intelligence";
      case "network":
        return "Network Baseline";
    }
  };

  return (
    <div className="space-y-6">
      {/* Live Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-secondary/30 rounded-lg p-3 border border-border">
          <div className="text-xs text-muted-foreground mb-1">Live Transactions</div>
          <div className="text-2xl">{liveTransactionCount.toLocaleString()}</div>
          <div className="flex items-center gap-1 mt-1">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-green-600">Processing</span>
          </div>
        </div>

        <div className="bg-secondary/30 rounded-lg p-3 border border-border">
          <div className="text-xs text-muted-foreground mb-1">Fraud Detected</div>
          <div className="text-2xl text-primary">{detectedFraudCount}</div>
          <div className="text-xs text-muted-foreground mt-1">
            {((detectedFraudCount / liveTransactionCount) * 100).toFixed(2)}% detection rate
          </div>
        </div>

        <div className="bg-secondary/30 rounded-lg p-3 border border-border">
          <div className="text-xs text-muted-foreground mb-1">Current Performance</div>
          <div className="text-2xl text-primary">
            {data[data.length - 1]?.crossChannel.toFixed(1)}%
          </div>
          <div className="text-xs text-green-600 mt-1">
            +{(data[data.length - 1]?.crossChannel - data[data.length - 1]?.network).toFixed(1)}%
            vs baseline
          </div>
        </div>
      </div>

      {/* Transaction Flow Visualization - LARGE */}
      <div className="bg-gradient-to-br from-secondary/20 to-secondary/5 rounded-lg p-6 border border-border relative overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            <h4>Live Transaction Stream</h4>
          </div>
          <Badge className="bg-green-50 border-green-500 text-green-700">
            <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
            LIVE
          </Badge>
        </div>

        {/* Transaction lanes - LARGE AREA (1200px height = 4x the chart) */}
        <div className="relative h-[1200px] bg-gradient-to-b from-muted/5 to-muted/20 rounded-lg border-2 border-dashed border-border/40 overflow-hidden">
          {/* Lane dividers */}
          {[0, 1, 2, 3, 4].map((lane) => (
            <div
              key={lane}
              className="absolute left-0 right-0 border-b border-border/20"
              style={{ top: `${(lane + 1) * 20}%` }}
            />
          ))}

          {/* Moving transaction bars */}
          {transactionBars.map((bar) => (
            <div
              key={bar.id}
              className={`absolute transition-all duration-100 ${getBarColor(
                bar.status,
                bar.detectedBy
              )} border-2 rounded-lg flex items-center justify-between px-4 py-3`}
              style={{
                left: `${bar.position}%`,
                top: `${bar.lane * 20 + 5}%`,
                width: "180px",
                height: "140px",
                transform: "translateX(-50%)",
                boxShadow:
                  bar.status === "fraud"
                    ? "0 8px 32px rgba(0, 0, 0, 0.3)"
                    : "0 4px 12px rgba(0, 0, 0, 0.1)",
              }}
            >
              <div className="flex flex-col gap-2 text-white flex-1">
                <div className="text-2xl font-mono">{bar.amount}</div>
                <div className="text-sm opacity-90">TXN-{bar.id.slice(-4)}</div>
              </div>
              <div className="text-xl">{getBarLabel(bar.status, bar.detectedBy)}</div>
            </div>
          ))}

          {/* Direction indicator */}
          <div className="absolute top-4 left-4 flex items-center gap-2 text-muted-foreground">
            <div className="flex items-center gap-1">
              <div className="w-8 h-1 bg-muted-foreground" />
              <div className="w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-8 border-l-muted-foreground" />
            </div>
            <span className="text-sm">Transaction Flow</span>
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 right-4 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-4 space-y-2">
            <div className="text-xs text-muted-foreground mb-2">Detection Status</div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 border-2 border-green-600 rounded" />
              <span className="text-xs">Clean</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-400 border-2 border-yellow-500 rounded" />
              <span className="text-xs">Suspicious</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 border-2 border-red-600 rounded shadow-lg shadow-red-500/50" />
              <span className="text-xs">Network Block</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-amber-500 border-2 border-amber-600 rounded shadow-lg shadow-amber-500/50" />
              <span className="text-xs">Device Intel Block</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-primary border-2 border-primary rounded shadow-lg shadow-primary/50" />
              <span className="text-xs">Cross-Channel Block</span>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Chart - SMALLER */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h4 className="mb-4">Detection Performance Comparison</h4>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="time" stroke="#6b7280" />
            <YAxis domain={[0, 100]} stroke="#6b7280" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="network"
              name="Network Baseline"
              stroke="#ef4444"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: "#ef4444", r: 3 }}
              isAnimationActive={true}
              animationDuration={500}
            />
            <Line
              type="monotone"
              dataKey="deviceIntel"
              name="Clari5 + Device Intelligence"
              stroke="#f59e0b"
              strokeWidth={2.5}
              dot={{ fill: "#f59e0b", r: 4 }}
              isAnimationActive={true}
              animationDuration={500}
            />
            <Line
              type="monotone"
              dataKey="crossChannel"
              name="Clari5 + Device Intel + Cross-Channel"
              stroke="#1e7eac"
              strokeWidth={3}
              dot={{ fill: "#1e7eac", r: 5 }}
              isAnimationActive={true}
              animationDuration={500}
            />
          </LineChart>
        </ResponsiveContainer>

        {/* Performance Comparison Summary */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-red-50 rounded-lg border border-red-200">
            <div className="text-xs text-red-600 mb-1">Network Baseline</div>
            <div className="text-2xl text-red-700">
              {data[data.length - 1]?.network.toFixed(1)}%
            </div>
            <div className="text-xs text-muted-foreground mt-1">Standard Detection</div>
          </div>
          <div className="text-center p-3 bg-amber-50 rounded-lg border border-amber-200">
            <div className="text-xs text-amber-600 mb-1">+ Device Intelligence</div>
            <div className="text-2xl text-amber-600">
              {data[data.length - 1]?.deviceIntel.toFixed(1)}%
            </div>
            <div className="text-xs text-green-600 mt-1">
              +
              {(data[data.length - 1]?.deviceIntel - data[data.length - 1]?.network).toFixed(1)}%
              improvement
            </div>
          </div>
          <div className="text-center p-3 bg-primary/10 rounded-lg border border-primary/30">
            <div className="text-xs text-primary mb-1">+ Cross-Channel</div>
            <div className="text-2xl text-primary">
              {data[data.length - 1]?.crossChannel.toFixed(1)}%
            </div>
            <div className="text-xs text-green-600 mt-1">
              +
              {(data[data.length - 1]?.crossChannel - data[data.length - 1]?.network).toFixed(1)}%
              improvement
            </div>
          </div>
        </div>
      </div>

      {/* Live Fraud Events Feed */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary" />
            Recent Fraud Detection Events
          </h4>
          <Badge className="bg-green-50 border-green-500 text-green-700">
            <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
            LIVE
          </Badge>
        </div>

        <div className="space-y-2 max-h-64 overflow-y-auto">
          {fraudEvents.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground text-sm">
              Monitoring for fraudulent activity...
            </div>
          ) : (
            fraudEvents.map((event) => (
              <div
                key={event.id}
                className={`p-3 rounded-lg border animate-in slide-in-from-top-2 ${getEventColor(
                  event.type
                )}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2 flex-1">
                    {getEventIcon(event.type)}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs uppercase tracking-wider">
                          {getEventLabel(event.type)}
                        </span>
                        <span className="text-xs text-muted-foreground">{event.time}</span>
                      </div>
                      <div className="text-sm">{event.reason}</div>
                      <div className="text-sm mt-1">Amount: {event.amount}</div>
                    </div>
                  </div>
                  <Badge
                    variant="destructive"
                    className="bg-red-500 text-white text-xs shrink-0"
                  >
                    BLOCKED
                  </Badge>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
