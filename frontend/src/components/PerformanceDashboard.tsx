import React from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Activity, TrendingUp, Shield, Zap, AlertTriangle, Clock } from "lucide-react";

export function PerformanceDashboard() {
  // Performance comparison data
  const performanceData = [
    { time: "00:00", clari5: 92, network: 67 },
    { time: "04:00", clari5: 91, network: 65 },
    { time: "08:00", clari5: 89, network: 66 },
    { time: "12:00", clari5: 93, network: 68 },
    { time: "16:00", clari5: 94, network: 67 },
    { time: "20:00", clari5: 95, network: 66 },
    { time: "24:00", clari5: 94.7, network: 67.2 },
  ];

  // ROI data
  const roiData = [
    { name: "Fraud Prevented", value: 43.0, color: "#00d4aa" },
    { name: "False Positive Reduction", value: 8.6, color: "#3b82f6" },
    { name: "Operational Efficiency", value: 4.1, color: "#fbbf24" },
    { name: "Customer Retention", value: 4.6, color: "#8b5cf6" },
  ];

  // Pattern detection data
  const patternData = [
    { system: "Network System", patterns: 3 },
    { system: "Clari5 AI", patterns: 47 },
  ];

  // Productivity radar data
  const productivityData = [
    { metric: "Cases/Day", clari5: 95, network: 23 },
    { metric: "Speed", clari5: 92, network: 12 },
    { metric: "Automation", clari5: 85, network: 0 },
    { metric: "Accuracy", clari5: 96, network: 71 },
    { metric: "Satisfaction", clari5: 96, network: 46 },
  ];

  // Live threats
  const threats = [
    {
      level: "critical",
      time: "14:35:22",
      desc: "Multi-state token attack detected - CUST-48291",
      value: "$2,499",
    },
    {
      level: "high",
      time: "14:34:18",
      desc: "Dormant token reactivation - TKN***9823",
      value: "$1,850",
    },
    {
      level: "high",
      time: "14:33:45",
      desc: "3AM drugstore pattern emerging",
      value: "$499",
    },
    {
      level: "medium",
      time: "14:32:10",
      desc: "Velocity spike on subscription tokens",
      value: "$299",
    },
  ];

  const getThreatColor = (level: string) => {
    switch (level) {
      case "critical":
        return "border-red-500";
      case "high":
        return "border-amber-500";
      case "medium":
        return "border-blue-500";
      default:
        return "border-gray-500";
    }
  };

  const getThreatBadgeVariant = (level: string): "destructive" | "secondary" | "default" => {
    switch (level) {
      case "critical":
        return "destructive";
      case "high":
        return "secondary";
      default:
        return "default";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-[#1e2139]/80 to-[#151932]/80 backdrop-blur-sm border-[#2a3151]">
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00d4aa] to-[#3b82f6] flex items-center justify-center">
              <span className="text-white text-xl">C5</span>
            </div>
            <div>
              <h1 className="text-white">Clari5 AI TokenGuard</h1>
              <p className="text-sm text-slate-400">Intelligent Tokenized Payment Security</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="bg-[#00d4aa]/10 border-[#00d4aa] text-[#00d4aa] hover:bg-[#00d4aa]/20">
              <div className="w-2 h-2 rounded-full bg-[#00d4aa] mr-2 animate-pulse" />
              LIVE
            </Badge>
            <Badge variant="outline" className="bg-[#3b82f6]/10 border-[#3b82f6] text-[#3b82f6]">
              Last Update: 2 sec ago
            </Badge>
          </div>
        </div>
      </Card>

    {/* KPI Cards
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Overall Performance Score *
        <Card className="bg-[#1e2139] border-[#2a3151] border-t-4 border-t-[#00d4aa] relative overflow-hidden">
          <div className="p-6">
            <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">
              Overall Performance Score
            </div>
            <div className="text-4xl text-white mb-2">94.7%</div>
            <div className="flex items-center gap-2 text-sm text-[#00d4aa]">
              <TrendingUp className="w-4 h-4" />
              +41% vs Network Baseline
            </div>
          </div>
        </Card>

        {/* Fraud Prevented *
        <Card className="bg-[#1e2139] border-[#2a3151] border-t-4 border-t-[#00d4aa]">
          <div className="p-6">
            <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">
              Fraud Prevented (Monthly)
            </div>
            <div className="text-4xl text-white mb-2">$4.7M</div>
            <div className="flex items-center gap-2 text-sm text-[#00d4aa]">
              <TrendingUp className="w-4 h-4" />
              +$2.8M YoY
            </div>
          </div>
        </Card>

        {/* Detection Rate *
        <Card className="bg-[#1e2139] border-[#2a3151] border-t-4 border-t-[#00d4aa]">
          <div className="p-6">
            <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">
              Detection Rate
            </div>
            <div className="text-4xl text-white mb-2">89.3%</div>
            <div className="flex items-center gap-2 text-sm text-[#00d4aa]">
              <TrendingUp className="w-4 h-4" />
              +33% vs Network (67%)
            </div>
          </div>
        </Card>

        {/* Response Time *
        <Card className="bg-[#1e2139] border-[#2a3151] border-t-4 border-t-[#00d4aa]">
          <div className="p-6">
            <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">
              Avg Response Time
            </div>
            <div className="text-4xl text-white mb-2">87ms</div>
            <div className="flex items-center gap-2 text-sm text-[#00d4aa]">
              <TrendingUp className="w-4 h-4" />
              96% faster than Network
            </div>
          </div>
        </Card>
      </div> */}

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Comparison Chart */}
        <Card className="lg:col-span-2 bg-[#1e2139] border-[#2a3151]">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white">Clari5 AI vs Network Performance</h3>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="bg-[#3b82f6] text-white border-[#3b82f6] hover:bg-[#3b82f6]/80"
                >
                  Daily
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="bg-[#151932] text-slate-400 border-[#2a3151] hover:bg-[#3b82f6] hover:text-white"
                >
                  Weekly
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="bg-[#151932] text-slate-400 border-[#2a3151] hover:bg-[#3b82f6] hover:text-white"
                >
                  Monthly
                </Button>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a3151" />
                <XAxis dataKey="time" stroke="#94a3b8" />
                <YAxis domain={[0, 100]} stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e2139",
                    border: "1px solid #2a3151",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="clari5"
                  name="Clari5 AI"
                  stroke="#00d4aa"
                  strokeWidth={3}
                  dot={{ fill: "#00d4aa", r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="network"
                  name="Network Baseline"
                  stroke="#ef4444"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ fill: "#ef4444", r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Live Threat Monitor */}
        <Card className="bg-[#1e2139] border-[#2a3151]">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white">Live Threat Monitor</h3>
              <span className="text-xs text-[#00d4aa]">Real-time</span>
            </div>
            <div className="space-y-3">
              {threats.map((threat, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg bg-[#1e2139]/50 border-l-4 ${getThreatColor(
                    threat.level
                  )}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <Badge
                      variant={getThreatBadgeVariant(threat.level)}
                      className="text-xs uppercase"
                    >
                      {threat.level}
                    </Badge>
                    <span className="text-xs text-slate-400">{threat.time}</span>
                  </div>
                  <div className="text-sm text-white mb-1">{threat.desc}</div>
                  <div className="text-sm text-[#00d4aa]">{threat.value}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Bottom Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ROI Impact */}
        <Card className="bg-[#1e2139] border-[#2a3151]">
          <div className="p-6">
            <h3 className="text-white mb-4">ROI Impact</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={roiData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: $${value}M`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {roiData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e2139",
                    border: "1px solid #2a3151",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Pattern Detection */}
        <Card className="bg-[#1e2139] border-[#2a3151]">
          <div className="p-6">
            <h3 className="text-white mb-4">Pattern Detection</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={patternData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a3151" />
                <XAxis dataKey="system" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e2139",
                    border: "1px solid #2a3151",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Bar dataKey="patterns" name="Patterns Discovered" radius={[8, 8, 0, 0]}>
                  {patternData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? "#ef4444" : "#00d4aa"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Analyst Productivity */}
        <Card className="bg-[#1e2139] border-[#2a3151]">
          <div className="p-6">
            <h3 className="text-white mb-4">Analyst Productivity</h3>
            <ResponsiveContainer width="100%" height={250}>
              <RadarChart data={productivityData}>
                <PolarGrid stroke="#2a3151" />
                <PolarAngleAxis dataKey="metric" stroke="#94a3b8" />
                <PolarRadiusAxis domain={[0, 100]} stroke="#94a3b8" />
                <Radar
                  name="Clari5 AI"
                  dataKey="clari5"
                  stroke="#00d4aa"
                  fill="#00d4aa"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Radar
                  name="Network"
                  dataKey="network"
                  stroke="#ef4444"
                  fill="#ef4444"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
                <Legend />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e2139",
                    border: "1px solid #2a3151",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
