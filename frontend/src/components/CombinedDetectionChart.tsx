import React, { useState, useEffect, useRef } from "react";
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
import { Button } from "./ui/button";
import { TrendingUp, Calendar } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Calendar as CalendarComponent } from "./ui/calendar";

interface DataPoint {
  time: string;
  clari5Detected: number;
  networkDetected: number;
  clari5Uplift: number;
  timestamp: number;
  date: Date;
}

type TimeRange = "7days" | "1month" | "custom";

export function CombinedDetectionChart() {
  const [timeRange, setTimeRange] = useState<TimeRange>("7days");
  const [customDateRange, setCustomDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  });
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  // Generate initial data with actual dates
  const generateInitialData = (): DataPoint[] => {
    const today = new Date(2025, 9, 27); // October 27, 2025
    const initialData: DataPoint[] = [];
    
    // Generate 30 days of historical data
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      
      // Generate network first, then ensure clari5 is significantly higher
      const network = Math.floor(150 + Math.random() * 100); // 150-250
      const upliftMultiplier = 2.5 + Math.random() * 1.5; // 2.5-4x
      const clari5 = Math.floor(network * upliftMultiplier);
      const uplift = clari5 - network;
      
      initialData.push({
        time: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        clari5Detected: clari5,
        networkDetected: network,
        clari5Uplift: uplift,
        timestamp: date.getTime(),
        date: date,
      });
    }
    
    return initialData;
  };

  const [data, setData] = useState<DataPoint[]>(generateInitialData());

  const [liveStats, setLiveStats] = useState({
    clari5Total: 180000,
    networkTotal: 60000,
  });

  const timeCounter = useRef(0);

  // Update detection data
  useEffect(() => {
    const interval = setInterval(() => {
      // Generate realistic fraud detection numbers per day
      // Ensure uplift is always between traditional and clari5
      const networkFrauds = Math.floor(150 + Math.random() * 100); // 150-250
      const upliftMultiplier = 2.5 + Math.random() * 1.5; // 2.5-4x
      const clari5Frauds = Math.floor(networkFrauds * upliftMultiplier);
      const uplift = clari5Frauds - networkFrauds;

      const today = new Date(2025, 9, 27); // October 27, 2025
      const newDate = new Date(today);
      newDate.setDate(today.getDate() + timeCounter.current);

      const newPoint: DataPoint = {
        time: newDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        clari5Detected: clari5Frauds,
        networkDetected: networkFrauds,
        clari5Uplift: uplift,
        timestamp: newDate.getTime(),
        date: newDate,
      };

      setData((prev) => {
        const updated = [...prev, newPoint];
        // Keep last 30 points
        if (updated.length > 30) {
          return updated.slice(-30);
        }
        return updated;
      });

      // Update live stats
      setLiveStats((prev) => ({
        clari5Total: prev.clari5Total + clari5Frauds,
        networkTotal: prev.networkTotal + networkFrauds,
      }));

      timeCounter.current += 1;
    }, 8000); // Slower update: 8 seconds instead of 5

    return () => clearInterval(interval);
  }, []);

  // Filter data based on selected time range
  const filteredData = (() => {
    if (timeRange === "custom" && customDateRange.from && customDateRange.to) {
      return data.filter(d => d.date >= customDateRange.from! && d.date <= customDateRange.to!);
    }
    
    const daysToShow = timeRange === "7days" ? 7 : 30;
    return data.slice(-daysToShow);
  })();

  const latestData = filteredData[filteredData.length - 1];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm mb-2">{label}</p>
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-primary">Clari5 AI:</span>
              <span className="text-sm text-primary">
                {payload[0]?.value?.toLocaleString()} frauds/day
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-red-600">Traditional Card based:</span>
              <span className="text-sm text-red-600">
                {payload[1]?.value?.toLocaleString()} frauds/day
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-green-600">Clari5 Uplift:</span>
              <span className="text-sm text-green-600">
                {payload[2]?.value?.toLocaleString()} frauds/day
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-4">
      {/* Time Range Filter */}
      <div className="flex items-center gap-2 mb-4">
        <Button
          variant={timeRange === "7days" ? "default" : "outline"}
          size="sm"
          onClick={() => setTimeRange("7days")}
        >
          7 Days
        </Button>
        <Button
          variant={timeRange === "1month" ? "default" : "outline"}
          size="sm"
          onClick={() => setTimeRange("1month")}
        >
          1 Month
        </Button>
        <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
          <PopoverTrigger asChild>
            <Button
              variant={timeRange === "custom" ? "default" : "outline"}
              size="sm"
              className="gap-2"
              onClick={() => setIsCalendarOpen(true)}
            >
              <Calendar className="w-4 h-4" />
              Custom Range
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start" sideOffset={8}>
            <CalendarComponent
              mode="range"
              selected={{ from: customDateRange.from, to: customDateRange.to }}
              onSelect={(range) => {
                setCustomDateRange({ from: range?.from, to: range?.to });
                if (range?.from && range?.to) {
                  setTimeRange("custom");
                  setIsCalendarOpen(false);
                }
              }}
              numberOfMonths={2}
              disabled={(date) => date > new Date(2025, 9, 27) || date < new Date(2025, 8, 1)}
            />
          </PopoverContent>
        </Popover>
        {timeRange === "custom" && customDateRange.from && customDateRange.to && (
          <Badge variant="outline" className="text-xs">
            {customDateRange.from.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {customDateRange.to.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </Badge>
        )}
      </div>

      {/* Live Statistics */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
          <div className="text-xs text-primary mb-2">Clari5 AI Detected</div>
          <div className="text-2xl text-primary">{liveStats.clari5Total.toLocaleString()}</div>
          <div className="flex items-center gap-1 mt-1">
            <TrendingUp className="w-3 h-3 text-green-600" />
            <span className="text-xs text-green-600">Superior Performance</span>
          </div>
        </div>

        <div className="bg-red-50 rounded-lg p-4 border border-red-200">
          <div className="text-xs text-red-600 mb-2">Traditional Card based Detected</div>
          <div className="text-2xl text-red-700">{liveStats.networkTotal.toLocaleString()}</div>
          <div className="text-xs text-muted-foreground mt-1">Traditional Detection</div>
        </div>
      </div>

      {/* Detection Performance Chart */}
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={filteredData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.5} />
          <XAxis
            dataKey="time"
            stroke="#6b7280"
            tick={{ fontSize: 12 }}
            angle={-45}
            textAnchor="end"
            height={60}
          />
          <YAxis
            stroke="#6b7280"
            domain={[0, 1000]}
            label={{
              value: "Frauds Detected (per day)",
              angle: -90,
              position: "insideLeft",
              style: { fontSize: 12, fill: "#6b7280" },
            }}
            tick={{ fontSize: 12 }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: "14px", paddingTop: "20px" }}
            formatter={(value) => {
              if (value === "clari5Detected") return "Clari5 AI Detection";
              if (value === "networkDetected") return "Traditional Card based Detection";
              if (value === "clari5Uplift") return "Clari5 Uplift";
              return value;
            }}
          />
          
          {/* Clari5 fraud detection line */}
          <Line
            type="monotone"
            dataKey="clari5Detected"
            name="Clari5 AI Detection"
            stroke="#1e7eac"
            strokeWidth={4}
            dot={{ fill: "#1e7eac", r: 5, strokeWidth: 2, stroke: "#fff" }}
            activeDot={{ r: 7, strokeWidth: 3 }}
            isAnimationActive={true}
            animationDuration={500}
          />
          
          {/* Traditional Card based fraud detection line */}
          <Line
            type="monotone"
            dataKey="networkDetected"
            name="Traditional Card based Detection"
            stroke="#ef4444"
            strokeWidth={3}
            strokeDasharray="8 4"
            dot={{ fill: "#ef4444", r: 4, strokeWidth: 2, stroke: "#fff" }}
            activeDot={{ r: 6, strokeWidth: 3 }}
            isAnimationActive={true}
            animationDuration={500}
          />
          
          {/* Clari5 Uplift line */}
          <Line
            type="monotone"
            dataKey="clari5Uplift"
            name="Clari5 Uplift"
            stroke="#10b981"
            strokeWidth={2}
            strokeDasharray="4 4"
            dot={{ fill: "#10b981", r: 3, strokeWidth: 2, stroke: "#fff" }}
            activeDot={{ r: 5, strokeWidth: 2 }}
            isAnimationActive={true}
            animationDuration={500}
          />
        </LineChart>
      </ResponsiveContainer>

      {/* Performance Comparison */}
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-primary">Clari5 AI System</div>
            <Badge className="bg-primary text-white">Superior</Badge>
          </div>
          <div className="text-3xl text-primary mb-1">
            {latestData?.clari5Detected?.toLocaleString() || 0}
          </div>
          <div className="text-xs text-muted-foreground">frauds detected per day</div>
          <div className="mt-3 pt-3 border-t border-primary/20">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Avg Range:</span>
              <span className="text-primary">375-1,000/day</span>
            </div>
          </div>
        </div>

        <div className="bg-red-50 rounded-lg p-4 border border-red-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-red-700">Traditional Card based</div>
            <Badge variant="destructive" className="bg-red-100 text-red-700">
              Limited
            </Badge>
          </div>
          <div className="text-3xl text-red-700 mb-1">
            {latestData?.networkDetected?.toLocaleString() || 0}
          </div>
          <div className="text-xs text-muted-foreground">frauds detected per day</div>
          <div className="mt-3 pt-3 border-t border-red-200">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Avg Range:</span>
              <span className="text-red-700">150-250/day</span>
            </div>
          </div>
        </div>
      </div>

      {/* Gap Analysis */}
      <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-green-700">Detection Gap</div>
            <div className="text-xs text-muted-foreground mt-1">
              Additional frauds caught by Clari5 AI
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl text-green-700">
              {latestData ? latestData.clari5Detected - latestData.networkDetected : 0}
            </div>
            <div className="text-xs text-green-600">
              {latestData
                ? `${(
                    ((latestData.clari5Detected - latestData.networkDetected) /
                      latestData.networkDetected) *
                    100
                  ).toFixed(0)}% more frauds detected`
                : "0% more"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
