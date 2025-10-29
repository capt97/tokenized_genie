import { useState, useEffect, useRef,React } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
import { CombinedDetectionChart } from "./CombinedDetectionChart";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  FunnelChart,
  Funnel,
  LabelList,
} from "recharts";
import {
  Activity,
  TrendingUp,
  TrendingDown,
  Shield,
  Zap,
  AlertTriangle,
  Clock,
  Target,
  Users,
  DollarSign,
  CheckCircle2,
  XCircle,
  BarChart3,
  Filter,
  Timer,
  Percent,
  Globe,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const API_BASE_URL = "http://localhost:8080/api/dashboard";

export function EnhancedPerformanceDashboard() {
  // State for all dashboard data (API-driven)
  const [kpis, setKpis] = useState<any[]>([]);
  const [liveThreats, setLiveThreats] = useState<Array<{
    id: string;
    level: string;
    time: string;
    description: string;
    value: string;
  }>>([]);
  const [performanceData, setPerformanceData] = useState<any[]>([]);
  const [funnelData, setFunnelData] = useState<any[]>([]);
  const [fprTrendData, setFprTrendData] = useState<any[]>([]);
  const [fraudTypeTrendData, setFraudTypeTrendData] = useState<any[]>([]);
  const [ttdData, setTtdData] = useState<any[]>([]);
  const [modelMetrics, setModelMetrics] = useState<any[]>([]);
  const [costData, setCostData] = useState<any[]>([]);
  const [geoData, setGeoData] = useState<any[]>([]);
  const [operationalMetrics, setOperationalMetrics] = useState<any>({});
  const [allThreatsPool, setAllThreatsPool] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const threatCounter = useRef(9);

  // Fetch all dashboard data on mount
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch KPIs
        const kpisRes = await fetch(`${API_BASE_URL}/kpis`);
        const kpisData = await kpisRes.json();
        setKpis(kpisData);

        // Fetch Performance Data
        const perfRes = await fetch(`${API_BASE_URL}/performance-data`);
        const perfData = await perfRes.json();
        setPerformanceData(perfData.map((d: any) => ({
          time: d.time,
          network: parseFloat(d.network),
          deviceIntel: parseFloat(d.device_intel),
          crossChannel: parseFloat(d.cross_channel)
        })));

        // Fetch Funnel Data
        const funnelRes = await fetch(`${API_BASE_URL}/funnel-data`);
        const funnelDataRes = await funnelRes.json();
        setFunnelData(funnelDataRes.map((d: any) => ({
          stage: d.stage,
          value: d.value,
          percentage: parseFloat(d.percentage)
        })));

        // Fetch FPR Trend
        const fprRes = await fetch(`${API_BASE_URL}/fpr-trend`);
        const fprData = await fprRes.json();
        setFprTrendData(fprData.map((d: any) => ({
          month: d.month,
          clari5: parseFloat(d.clari5),
          network: parseFloat(d.network)
        })));

        // Fetch Fraud Type Trends
        const fraudRes = await fetch(`${API_BASE_URL}/fraud-type-trends`);
        const fraudData = await fraudRes.json();
        setFraudTypeTrendData(fraudData.map((d: any) => ({
          week: d.week,
          accountTakeover: d.account_takeover,
          cardTesting: d.card_testing,
          friendlyFraud: d.friendly_fraud,
          synthetic: d.synthetic
        })));

        // Fetch Time to Detection
        const ttdRes = await fetch(`${API_BASE_URL}/time-to-detection`);
        const ttdDataRes = await ttdRes.json();
        setTtdData(ttdDataRes.map((d: any) => ({
          range: d.range,
          count: d.count
        })));

        // Fetch Model Metrics
        const modelRes = await fetch(`${API_BASE_URL}/model-metrics`);
        const modelData = await modelRes.json();
        setModelMetrics(modelData.map((d: any) => ({
          metric: d.metric,
          clari5: parseFloat(d.clari5),
          network: parseFloat(d.network),
          target: parseFloat(d.target)
        })));

        // Fetch Cost Data
        const costRes = await fetch(`${API_BASE_URL}/cost-data`);
        const costDataRes = await costRes.json();
        setCostData(costDataRes.map((d: any) => ({
          category: d.category,
          value: d.value,
          color: d.color
        })));

        // Fetch Geographic Data
        const geoRes = await fetch(`${API_BASE_URL}/geographic-data`);
        const geoDataRes = await geoRes.json();
        setGeoData(geoDataRes.map((d: any) => ({
          region: d.region,
          fraudRate: parseFloat(d.fraud_rate),
          volume: d.volume,
          prevented: d.prevented
        })));

        // Fetch Operational Metrics
        const opRes = await fetch(`${API_BASE_URL}/operational-metrics`);
        const opData = await opRes.json();
        
        // Transform operational metrics into structured object
        const opMetrics: any = {};
        opData.forEach((item: any) => {
          opMetrics[item.metric_type] = item;
        });
        setOperationalMetrics(opMetrics);

      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };

    fetchDashboardData();
  }, []);

  // Fetch threats ONCE on mount and cycle through them
  useEffect(() => {
    const fetchThreats = async () => {
      try {
        const threatsRes = await fetch(`${API_BASE_URL}/live-threats`);
        const threatsData = await threatsRes.json();
        
        const threats = threatsData.map((t: any) => ({
          id: t.id.toString(),
          level: t.level,
          time: t.time,
          description: t.description,
          value: t.value
        }));

        setAllThreatsPool(threats);
        setLiveThreats(threats.slice(0, 15));
      } catch (error) {
        console.error("Error fetching threats:", error);
      }
    };

    fetchThreats();
  }, []);

  // Auto-cycle through threats every 4 seconds
  useEffect(() => {
    if (allThreatsPool.length === 0) return;

    const interval = setInterval(() => {
      const threat = allThreatsPool[currentIndex];
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0].substring(0, 8);
      
      const newThreat = {
        ...threat,
        id: `${Date.now()}-${currentIndex}`,
        time: timeStr,
      };

      setLiveThreats((prev) => [newThreat, ...prev].slice(0, 15));
      setCurrentIndex((prevIndex) => (prevIndex + 1) % allThreatsPool.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [allThreatsPool, currentIndex]);

  const getThreatColor = (level: string) => {
    switch (level) {
      case "critical": return "border-red-500";
      case "high": return "border-amber-500";
      case "medium": return "border-blue-400";
      default: return "border-gray-300";
    }
  };

  const getThreatBadgeVariant = (level: string): "destructive" | "secondary" | "default" => {
    switch (level) {
      case "critical": return "destructive";
      case "high": return "secondary";
      default: return "default";
    }
  };

  // Get specific operational metrics safely
  const queueHealth = operationalMetrics['queue_health'] || {};
  const slaCompliance = operationalMetrics['sla_compliance'] || {};
  const costPerInvestigation = operationalMetrics['cost_per_investigation'] || {};
  const fpPrevented = operationalMetrics['false_positives_prevented'] || {};

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-[#5da5c8] flex items-center justify-center">
              <span className="text-white text-xl">C5</span>
            </div>
            <div>
              <h1 className="text-foreground">Clari5 AI TokenGuard - Performance Analytics</h1>
              <p className="text-sm text-muted-foreground">
                Comprehensive fraud detection metrics & operational intelligence
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="bg-green-50 border-green-500 text-green-700 hover:bg-green-100">
              <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
              LIVE
            </Badge>
            <Badge variant="outline" className="bg-primary/5 border-primary/30 text-primary">
              Last Update: 2 sec ago
            </Badge>
          </div>
        </div>
      </Card>

      {/* Main Charts Row 1 - Detection Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Combined Detection Performance */}
        <Card className="lg:col-span-2">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3>Detection Performance - Live Stream</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Real-time fraud detection comparison (daily metrics)
                </p>
              </div>
              <Badge className="bg-green-50 border-green-500 text-green-700">
                <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
                LIVE
              </Badge>
            </div>
            <CombinedDetectionChart />
          </div>
        </Card>

        {/* Live Threat Monitor */}
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3>Live Threat Feed</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {liveThreats.length} active alerts
                </p>
              </div>
              <Badge className="bg-green-50 border-green-500 text-green-700">
                <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
                LIVE
              </Badge>
            </div>
            <ScrollArea className="h-[600px] pr-4">
              <div className="space-y-3">
                {liveThreats.map((threat) => (
                  <div
                    key={threat.id}
                    className={`p-3 rounded-lg bg-muted/30 border-l-4 ${getThreatColor(threat.level)} animate-in slide-in-from-top-2`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Badge variant={getThreatBadgeVariant(threat.level)} className="text-xs uppercase">
                        {threat.level}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{threat.time}</span>
                    </div>
                    <div className="text-sm mb-1">{threat.description}</div>
                    <div className="text-sm text-primary">{threat.value}</div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </Card>
      </div>

      {/* Main Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* False Positive Rate Trend */}
        <Card>
          <div className="p-6">
            <h3 className="mb-4">False Positive Rate - 6 Month Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={fprTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip contentStyle={{backgroundColor: "#ffffff", border: "1px solid #e5e7eb", borderRadius: "8px"}} />
                <Legend />
                <Area type="monotone" dataKey="network" name="Network" stroke="#ef4444" fill="#ef4444" fillOpacity={0.3} />
                <Area type="monotone" dataKey="clari5" name="Clari5 AI" stroke="#1e7eac" fill="#1e7eac" fillOpacity={0.4} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Alert Funnel */}
        <Card>
          <div className="p-6">
            <h3 className="mb-4">Alert Processing Funnel</h3>
            <div className="space-y-3">
              {funnelData.map((stage, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-1 text-sm">
                    <span className="text-muted-foreground">{stage.stage}</span>
                    <span>{stage.value.toLocaleString()}</span>
                  </div>
                  <div className="relative h-8 bg-muted rounded-lg overflow-hidden">
                    <div className={`h-full ${index === 0 ? "bg-gradient-to-r from-primary to-[#5da5c8]" : index === funnelData.length - 1 ? "bg-gradient-to-r from-red-500 to-red-600" : "bg-gradient-to-r from-[#5da5c8] to-[#9cc9e0]"}`} style={{ width: `${stage.percentage}%` }} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs text-white font-medium">{stage.percentage}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Time to Detection */}
        <Card>
          <div className="p-6">
            <h3 className="mb-4">Time to Detection Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={ttdData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" stroke="#6b7280" />
                <YAxis dataKey="range" type="category" stroke="#6b7280" />
                <Tooltip contentStyle={{backgroundColor: "#ffffff", border: "1px solid #e5e7eb", borderRadius: "8px"}} />
                <Bar dataKey="count" name="Alerts" fill="#1e7eac" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Main Charts Row 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Fraud Type Trends */}
        <Card className="lg:col-span-2">
          <div className="p-6">
            <h3 className="mb-4">Fraud Type Trends - Last 4 Weeks</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={fraudTypeTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="week" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip contentStyle={{backgroundColor: "#ffffff", border: "1px solid #e5e7eb", borderRadius: "8px"}} />
                <Legend />
                <Area type="monotone" dataKey="accountTakeover" stackId="1" name="Account Takeover" stroke="#ef4444" fill="#ef4444" />
                <Area type="monotone" dataKey="cardTesting" stackId="1" name="Card Testing" stroke="#f59e0b" fill="#f59e0b" />
                <Area type="monotone" dataKey="friendlyFraud" stackId="1" name="Friendly Fraud" stroke="#1e7eac" fill="#1e7eac" />
                <Area type="monotone" dataKey="synthetic" stackId="1" name="Synthetic Identity" stroke="#8b5cf6" fill="#8b5cf6" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Model Performance Comparison */}
        <Card>
          <div className="p-6">
            <h3 className="mb-4">Model Performance Metrics</h3>
            <div className="space-y-4">
              {modelMetrics.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2 text-sm">
                    <span className="text-muted-foreground">{item.metric}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-primary">{item.clari5}%</span>
                      <span className="text-muted-foreground">vs</span>
                      <span className="text-red-500">{item.network}%</span>
                    </div>
                  </div>
                  <div className="relative h-4 bg-muted rounded-full overflow-hidden">
                    <div className="absolute h-full bg-red-200" style={{ width: `${item.network}%` }} />
                    <div className="absolute h-full bg-gradient-to-r from-primary to-[#5da5c8]" style={{ width: `${item.clari5}%` }} />
                    <div className="absolute h-full border-l-2 border-gray-400" style={{ left: `${item.target}%` }} />
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-muted-foreground">Target: {item.target}%</span>
                    <span className="text-xs text-green-600">+{(item.clari5 - item.network).toFixed(1)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Cost Breakdown */}
        <Card>
          <div className="p-6">
            <h3 className="mb-4">Cost Analysis (Monthly)</h3>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={costData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2} dataKey="value">
                  {costData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{backgroundColor: "#ffffff", border: "1px solid #e5e7eb", borderRadius: "8px"}} formatter={(value: number) => `$${value}K`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {costData.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground">{item.category}</span>
                  </div>
                  <span>${item.value}K</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Geographic Analysis - Southeast Asia */}
      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3>Southeast Asia Fraud Analysis</h3>
            <Globe className="w-5 h-5 text-primary" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-4">
            {geoData.map((region, index) => (
              <div key={index} className="p-4 bg-secondary/30 rounded-lg border border-border hover:border-primary transition-all">
                <div className="text-sm text-muted-foreground mb-2">{region.region}</div>
                <div className="text-2xl mb-1">{region.fraudRate}%</div>
                <Separator className="my-2" />
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Volume:</span>
                    <span className="text-foreground">{region.volume.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Prevented:</span>
                    <span className="text-primary">{region.prevented.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
{/* Key Performance Metrics */}
<div className="grid grid-cols-5 gap-4">
  {/* Alerts Processed */}
  <Card className="border-t-4 border-t-blue-800">
    <div className="p-4">
      <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
        ALERTS PROCESSED
      </div>
      <div className="text-2xl font-bold mb-1">2,467</div>
      <div className="flex items-center gap-1 text-xs text-green-600">
        <TrendingUp className="w-3 h-3" />
        +18% vs yesterday
      </div>
    </div>
  </Card>

  {/* Detection Rate */}
  <Card className="border-t-4 border-t-blue-800">
    <div className="p-4">
      <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
        DETECTION RATE
      </div>
      <div className="text-2xl font-bold mb-1">89.3%</div>
      <div className="flex items-center gap-1 text-xs text-green-600">
        <TrendingUp className="w-3 h-3" />
        +33% vs 67%
      </div>
    </div>
  </Card>

  {/* False Positive Rate */}
  <Card className="border-t-4 border-t-blue-800">
    <div className="p-4">
      <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
        FALSE POSITIVE RATE
      </div>
      <div className="text-2xl font-bold mb-1">5.3%</div>
      <div className="flex items-center gap-1 text-xs text-green-600">
        <TrendingDown className="w-3 h-3" />
        -85% vs 35.7%
      </div>
    </div>
  </Card>

  {/* Fraud Prevented */}
  <Card className="border-t-4 border-t-blue-800">
    <div className="p-4">
      <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
        FRAUD PREVENTED
      </div>
      <div className="text-2xl font-bold mb-1">S$4.7M</div>
      <div className="flex items-center gap-1 text-xs text-green-600">
        <TrendingUp className="w-3 h-3" />
        +S$2.8M YoY
      </div>
    </div>
  </Card>

  {/* Response Time */}
  <Card className="border-t-4 border-t-blue-800">
    <div className="p-4">
      <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
        AVG RESPONSE TIME
      </div>
      <div className="text-2xl font-bold mb-1">87ms</div>
      <div className="flex items-center gap-1 text-xs text-green-600">
        <TrendingUp className="w-3 h-3" />
        96% faster
      </div>
    </div>
  </Card>
</div>

    </div>
  );
}
