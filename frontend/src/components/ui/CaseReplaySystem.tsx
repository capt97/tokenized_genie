import { useState, useEffect } from "react";
import { Button } from "./button";
import { Card } from "./card";
import { Badge } from "./badge";
import { Slider } from "./slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";
import { ScrollArea } from "./scroll-area";
import { Separator } from "./separator";
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle,
  User,
  Bot,
  TrendingUp,
  Shield,
  FileText,
  Calendar,
  DollarSign,
  MapPin,
  CreditCard,
  Search,
  Filter,
  Eye
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

interface CaseEvent {
  id: string;
  timestamp: Date;
  type: 'transaction' | 'alert' | 'analyst_action' | 'system_decision' | 'outcome';
  title: string;
  description: string;
  severity?: 'high' | 'medium' | 'low';
  actor?: 'system' | 'analyst' | 'customer';
  details?: Record<string, any>;
}

interface Case {
  id: string;
  caseNumber: string;
  startDate: Date;
  endDate: Date;
  status: 'confirmed_fraud' | 'false_positive' | 'under_review' | 'cleared';
  totalAmount: number;
  transactionCount: number;
  customer: {
    id: string;
    name: string;
    riskScore: number;
  };
  outcome: {
    finalDecision: string;
    amountRecovered: number;
    amountLost: number;
    resolutionTime: number; // in hours
  };
  events: CaseEvent[];
  tokens: string[];
  merchants: string[];
  geography: string;
  alertsTriggered: number;
  analystNotes: string[];
  learningPoints: string[];
}

// Mock data for historical cases
const mockCases: Case[] = [
  {
    id: "case-001",
    caseNumber: "FRD-2025-10-001",
    startDate: new Date(2025, 9, 15, 9, 23),
    endDate: new Date(2025, 9, 15, 14, 45),
    status: 'confirmed_fraud',
    totalAmount: 8450.00,
    transactionCount: 12,
    customer: {
      id: "CUST-9234",
      name: "Alex Tan",
      riskScore: 87
    },
    outcome: {
      finalDecision: "Confirmed Fraud - Account Compromised",
      amountRecovered: 7200.00,
      amountLost: 1250.00,
      resolutionTime: 5.37
    },
    events: [],
    tokens: ["Apple Pay", "Google Pay"],
    merchants: ["CryptoExchange SG", "Gaming World", "Digital Goods Store"],
    geography: "Singapore",
    alertsTriggered: 8,
    analystNotes: [
      "Multiple high-value transactions in short timeframe",
      "Device fingerprint mismatch detected",
      "Customer confirmed unauthorized activity"
    ],
    learningPoints: [
      "Cross-token fraud pattern identified - add to detection rules",
      "Geographic velocity check would have caught this 2 hours earlier",
      "Customer notification delay contributed to losses"
    ]
  },
  {
    id: "case-002",
    caseNumber: "FRD-2025-10-002",
    startDate: new Date(2025, 9, 18, 14, 12),
    endDate: new Date(2025, 9, 18, 15, 30),
    status: 'false_positive',
    totalAmount: 3200.00,
    transactionCount: 5,
    customer: {
      id: "CUST-5721",
      name: "Sarah Wong",
      riskScore: 42
    },
    outcome: {
      finalDecision: "False Positive - Legitimate Travel Purchases",
      amountRecovered: 0,
      amountLost: 0,
      resolutionTime: 1.3
    },
    events: [],
    tokens: ["Visa Token"],
    merchants: ["Airport Duty Free", "Hotel Booking", "Car Rental"],
    geography: "Malaysia",
    alertsTriggered: 3,
    analystNotes: [
      "Geographic anomaly triggered alert",
      "Customer confirmed travel plans",
      "Legitimate business travel verified"
    ],
    learningPoints: [
      "Need better integration with customer travel notifications",
      "Merchant category combination (travel) should have lower threshold",
      "Quick resolution prevented customer frustration"
    ]
  },
  {
    id: "case-003",
    caseNumber: "FRD-2025-10-003",
    startDate: new Date(2025, 9, 22, 2, 45),
    endDate: new Date(2025, 9, 23, 10, 15),
    status: 'confirmed_fraud',
    totalAmount: 15750.00,
    transactionCount: 23,
    customer: {
      id: "CUST-3487",
      name: "Michael Chen",
      riskScore: 94
    },
    outcome: {
      finalDecision: "Confirmed Fraud - Token Compromise",
      amountRecovered: 12500.00,
      amountLost: 3250.00,
      resolutionTime: 31.5
    },
    events: [],
    tokens: ["Merchant Token", "Apple Pay", "Google Pay"],
    merchants: ["E-commerce Store", "Digital Marketplace", "Subscription Service", "Gaming Platform"],
    geography: "Indonesia",
    alertsTriggered: 15,
    analystNotes: [
      "Unusual nighttime activity pattern",
      "Multiple token types compromised",
      "Merchant breach suspected - escalated to investigation team",
      "Pattern matches known fraud ring MO"
    ],
    learningPoints: [
      "Merchant breach affected multiple customers - need merchant monitoring",
      "Night-time activity threshold should be more sensitive",
      "Cross-customer pattern detection proved valuable",
      "Earlier merchant notification would have reduced losses"
    ]
  }
];

// Generate detailed events for a case
const generateCaseEvents = (caseData: Case): CaseEvent[] => {
  const events: CaseEvent[] = [];
  const startTime = caseData.startDate.getTime();
  const endTime = caseData.endDate.getTime();
  const duration = endTime - startTime;

  // Initial transaction
  events.push({
    id: `${caseData.id}-evt-001`,
    timestamp: new Date(startTime),
    type: 'transaction',
    title: 'First Suspicious Transaction',
    description: `Transaction of S$${(caseData.totalAmount * 0.15).toFixed(2)} at ${caseData.merchants[0]}`,
    severity: 'low',
    actor: 'customer',
    details: {
      amount: caseData.totalAmount * 0.15,
      merchant: caseData.merchants[0],
      token: caseData.tokens[0]
    }
  });

  // First alert
  events.push({
    id: `${caseData.id}-evt-002`,
    timestamp: new Date(startTime + duration * 0.1),
    type: 'alert',
    title: 'Velocity Alert Triggered',
    description: 'Unusual transaction frequency detected',
    severity: 'medium',
    actor: 'system',
    details: {
      alertType: 'velocity',
      threshold: '5 transactions in 10 minutes'
    }
  });

  // More transactions
  events.push({
    id: `${caseData.id}-evt-003`,
    timestamp: new Date(startTime + duration * 0.15),
    type: 'transaction',
    title: 'High-Value Transaction',
    description: `Transaction of S$${(caseData.totalAmount * 0.35).toFixed(2)} at ${caseData.merchants[1] || caseData.merchants[0]}`,
    severity: 'high',
    actor: 'customer',
    details: {
      amount: caseData.totalAmount * 0.35,
      merchant: caseData.merchants[1] || caseData.merchants[0],
      token: caseData.tokens[1] || caseData.tokens[0]
    }
  });

  // System decision
  events.push({
    id: `${caseData.id}-evt-004`,
    timestamp: new Date(startTime + duration * 0.2),
    type: 'system_decision',
    title: 'AI Risk Score Elevated',
    description: `Risk score increased to ${caseData.customer.riskScore}`,
    severity: 'high',
    actor: 'system',
    details: {
      previousScore: 45,
      newScore: caseData.customer.riskScore,
      factors: ['velocity', 'amount', 'merchant_category']
    }
  });

  // Critical alert
  events.push({
    id: `${caseData.id}-evt-005`,
    timestamp: new Date(startTime + duration * 0.25),
    type: 'alert',
    title: 'Critical: Device Fingerprint Mismatch',
    description: 'Transaction from unrecognized device',
    severity: 'high',
    actor: 'system',
    details: {
      alertType: 'device_mismatch',
      confidence: 0.92
    }
  });

  // Analyst reviews
  events.push({
    id: `${caseData.id}-evt-006`,
    timestamp: new Date(startTime + duration * 0.35),
    type: 'analyst_action',
    title: 'Case Assigned to Analyst',
    description: 'Fraud analyst begins investigation',
    actor: 'analyst',
    details: {
      analyst: 'Jane Smith',
      priority: 'high'
    }
  });

  // More transactions continue
  events.push({
    id: `${caseData.id}-evt-007`,
    timestamp: new Date(startTime + duration * 0.4),
    type: 'transaction',
    title: 'Multiple Rapid Transactions',
    description: `Series of ${Math.floor(caseData.transactionCount * 0.4)} transactions totaling S$${(caseData.totalAmount * 0.3).toFixed(2)}`,
    severity: 'high',
    actor: 'customer',
    details: {
      count: Math.floor(caseData.transactionCount * 0.4),
      totalAmount: caseData.totalAmount * 0.3
    }
  });

  // Analyst action
  events.push({
    id: `${caseData.id}-evt-008`,
    timestamp: new Date(startTime + duration * 0.5),
    type: 'analyst_action',
    title: 'Account Temporarily Suspended',
    description: 'Preventive action taken to stop further transactions',
    severity: 'high',
    actor: 'analyst',
    details: {
      action: 'suspend',
      reason: 'High fraud probability'
    }
  });

  // Customer contact
  events.push({
    id: `${caseData.id}-evt-009`,
    timestamp: new Date(startTime + duration * 0.6),
    type: 'analyst_action',
    title: 'Customer Contacted',
    description: 'Attempted to reach customer via phone and SMS',
    actor: 'analyst',
    details: {
      method: 'phone_and_sms',
      status: caseData.status === 'confirmed_fraud' ? 'Customer confirmed fraud' : 'Customer confirmed legitimate'
    }
  });

  // System updates
  events.push({
    id: `${caseData.id}-evt-010`,
    timestamp: new Date(startTime + duration * 0.7),
    type: 'system_decision',
    title: 'Related Cases Identified',
    description: 'Pattern matches 3 other recent cases',
    actor: 'system',
    details: {
      relatedCases: 3,
      pattern: 'cross_token_fraud'
    }
  });

  // Analyst deep dive
  events.push({
    id: `${caseData.id}-evt-011`,
    timestamp: new Date(startTime + duration * 0.8),
    type: 'analyst_action',
    title: 'Deep Analysis Completed',
    description: 'Network graph and merchant investigation performed',
    actor: 'analyst',
    details: {
      analysisType: 'deep_investigation',
      findings: caseData.analystNotes
    }
  });

  // Final outcome
  events.push({
    id: `${caseData.id}-evt-012`,
    timestamp: new Date(endTime),
    type: 'outcome',
    title: 'Case Resolved',
    description: caseData.outcome.finalDecision,
    severity: caseData.status === 'confirmed_fraud' ? 'high' : 'low',
    actor: 'analyst',
    details: {
      decision: caseData.status,
      amountRecovered: caseData.outcome.amountRecovered,
      amountLost: caseData.outcome.amountLost
    }
  });

  return events.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
};

// Add events to all cases
mockCases.forEach(caseData => {
  caseData.events = generateCaseEvents(caseData);
});

export function CaseReplaySystem() {
  const [selectedCase, setSelectedCase] = useState<Case | null>(mockCases[0]);
  const [currentEventIndex, setCurrentEventIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Playback control
  useEffect(() => {
    if (!isPlaying || !selectedCase) return;

    const interval = setInterval(() => {
      setCurrentEventIndex(prev => {
        if (prev >= selectedCase.events.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2000 / playbackSpeed);

    return () => clearInterval(interval);
  }, [isPlaying, selectedCase, playbackSpeed]);

  const handleCaseSelect = (caseId: string) => {
    const caseData = mockCases.find(c => c.id === caseId);
    setSelectedCase(caseData || null);
    setCurrentEventIndex(0);
    setIsPlaying(false);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleStepBack = () => {
    setCurrentEventIndex(prev => Math.max(0, prev - 1));
    setIsPlaying(false);
  };

  const handleStepForward = () => {
    if (!selectedCase) return;
    setCurrentEventIndex(prev => Math.min(selectedCase.events.length - 1, prev + 1));
    setIsPlaying(false);
  };

  const handleReset = () => {
    setCurrentEventIndex(0);
    setIsPlaying(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed_fraud': return 'bg-red-100 text-red-800 border-red-300';
      case 'false_positive': return 'bg-green-100 text-green-800 border-green-300';
      case 'under_review': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'cleared': return 'bg-blue-100 text-blue-800 border-blue-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getSeverityColor = (severity?: string) => {
    switch (severity) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-orange-600';
      case 'low': return 'text-yellow-600';
      default: return 'text-gray-600';
    }
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'transaction': return <CreditCard className="h-4 w-4" />;
      case 'alert': return <AlertTriangle className="h-4 w-4" />;
      case 'analyst_action': return <User className="h-4 w-4" />;
      case 'system_decision': return <Bot className="h-4 w-4" />;
      case 'outcome': return <CheckCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const filteredCases = mockCases.filter(c => {
    if (filterStatus !== "all" && c.status !== filterStatus) return false;
    if (searchQuery && !c.caseNumber.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !c.customer.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  // Generate risk score timeline data
  const riskScoreTimeline = selectedCase ? selectedCase.events.map((event, index) => {
    let riskScore = 35;
    if (index > 0) riskScore = 45;
    if (index > 2) riskScore = 62;
    if (index > 3) riskScore = selectedCase.customer.riskScore;
    if (index > 6) riskScore = Math.min(95, selectedCase.customer.riskScore + 8);
    
    return {
      name: event.timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      score: riskScore,
      event: event.title
    };
  }).slice(0, currentEventIndex + 1) : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2>Case Replay & Analysis</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Review and learn from historical fraud investigations
          </p>
        </div>
        <Badge variant="outline" className="px-4 py-2">
          <Clock className="h-4 w-4 mr-2" />
          {filteredCases.length} Historical Cases
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Sidebar - Case Selector */}
        <div className="lg:col-span-1 space-y-4">
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search cases..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none text-sm"
              />
            </div>
            <div className="flex items-center gap-2 mb-4">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="flex-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cases</SelectItem>
                  <SelectItem value="confirmed_fraud">Confirmed Fraud</SelectItem>
                  <SelectItem value="false_positive">False Positive</SelectItem>
                  <SelectItem value="under_review">Under Review</SelectItem>
                  <SelectItem value="cleared">Cleared</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </Card>

          <ScrollArea className="h-[calc(100vh-20rem)]">
            <div className="space-y-3">
              {filteredCases.map((caseData) => (
                <Card
                  key={caseData.id}
                  className={`p-4 cursor-pointer transition-all hover:shadow-md ${
                    selectedCase?.id === caseData.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => handleCaseSelect(caseData.id)}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm">{caseData.caseNumber}</span>
                      <Badge className={getStatusColor(caseData.status)} variant="outline">
                        {caseData.status.replace('_', ' ')}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{caseData.customer.name}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{caseData.startDate.toLocaleDateString()}</span>
                      <span className="text-primary">S${caseData.totalAmount.toFixed(0)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <Badge variant="secondary">{caseData.transactionCount} txns</Badge>
                      <Badge variant="secondary">{caseData.alertsTriggered} alerts</Badge>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-3 space-y-6">
          {selectedCase ? (
            <>
              {/* Case Overview Card */}
              <Card className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Case Number</p>
                    <p className="font-medium">{selectedCase.caseNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Customer</p>
                    <p className="font-medium">{selectedCase.customer.name}</p>
                    <p className="text-xs text-muted-foreground">Risk Score: {selectedCase.customer.riskScore}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Amount</p>
                    <p className="font-medium text-primary">S${selectedCase.totalAmount.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Resolution Time</p>
                    <p className="font-medium">{selectedCase.outcome.resolutionTime.toFixed(1)}h</p>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Status</p>
                    <Badge className={getStatusColor(selectedCase.status)}>
                      {selectedCase.status.replace('_', ' ')}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Amount Recovered</p>
                    <p className="font-medium text-green-600">S${selectedCase.outcome.amountRecovered.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Amount Lost</p>
                    <p className="font-medium text-red-600">S${selectedCase.outcome.amountLost.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Geography</p>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      <p className="text-sm">{selectedCase.geography}</p>
                    </div>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm text-muted-foreground">Tokens:</span>
                  {selectedCase.tokens.map((token, i) => (
                    <Badge key={i} variant="outline">{token}</Badge>
                  ))}
                  <span className="text-sm text-muted-foreground ml-4">Merchants:</span>
                  {selectedCase.merchants.map((merchant, i) => (
                    <Badge key={i} variant="secondary">{merchant}</Badge>
                  ))}
                </div>
              </Card>

              {/* Playback Controls */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3>Timeline Playback</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Speed:</span>
                    <Select value={playbackSpeed.toString()} onValueChange={(v) => setPlaybackSpeed(Number(v))}>
                      <SelectTrigger className="w-24">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0.5">0.5x</SelectItem>
                        <SelectItem value="1">1x</SelectItem>
                        <SelectItem value="2">2x</SelectItem>
                        <SelectItem value="4">4x</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Button onClick={handleReset} variant="outline" size="sm">
                      <SkipBack className="h-4 w-4" />
                    </Button>
                    <Button onClick={handleStepBack} variant="outline" size="sm">
                      <SkipBack className="h-4 w-4" />
                    </Button>
                    <Button onClick={handlePlayPause} size="sm" className="px-8">
                      {isPlaying ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                      {isPlaying ? 'Pause' : 'Play'}
                    </Button>
                    <Button onClick={handleStepForward} variant="outline" size="sm">
                      <SkipForward className="h-4 w-4" />
                    </Button>
                    <div className="flex-1 flex items-center gap-2">
                      <span className="text-sm text-muted-foreground whitespace-nowrap">
                        Event {currentEventIndex + 1} / {selectedCase.events.length}
                      </span>
                      <Slider
                        value={[currentEventIndex]}
                        min={0}
                        max={selectedCase.events.length - 1}
                        step={1}
                        onValueChange={(v) => {
                          setCurrentEventIndex(v[0]);
                          setIsPlaying(false);
                        }}
                        className="flex-1"
                      />
                    </div>
                  </div>

                  {/* Current Event Display */}
                  {selectedCase.events[currentEventIndex] && (
                    <Card className="p-4 bg-primary/5 border-primary">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg bg-primary/10 ${getSeverityColor(selectedCase.events[currentEventIndex].severity)}`}>
                          {getEventIcon(selectedCase.events[currentEventIndex].type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4>{selectedCase.events[currentEventIndex].title}</h4>
                            <span className="text-sm text-muted-foreground">
                              {selectedCase.events[currentEventIndex].timestamp.toLocaleTimeString()}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">{selectedCase.events[currentEventIndex].description}</p>
                          {selectedCase.events[currentEventIndex].actor && (
                            <div className="mt-2 flex items-center gap-2">
                              <Badge variant="outline" className="text-xs">
                                {selectedCase.events[currentEventIndex].actor === 'system' ? (
                                  <><Bot className="h-3 w-3 mr-1" /> System</>
                                ) : selectedCase.events[currentEventIndex].actor === 'analyst' ? (
                                  <><User className="h-3 w-3 mr-1" /> Analyst</>
                                ) : (
                                  <><User className="h-3 w-3 mr-1" /> Customer</>
                                )}
                              </Badge>
                              {selectedCase.events[currentEventIndex].severity && (
                                <Badge variant="outline" className={`text-xs ${getSeverityColor(selectedCase.events[currentEventIndex].severity)}`}>
                                  {selectedCase.events[currentEventIndex].severity?.toUpperCase()}
                                </Badge>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </Card>
                  )}
                </div>
              </Card>

              {/* Two Column Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Risk Score Timeline */}
                <Card className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <h3>Risk Score Evolution</h3>
                  </div>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={riskScoreTimeline}>
                      <defs>
                        <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#dc3545" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#dc3545" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                      <XAxis 
                        dataKey="name" 
                        stroke="#6b7280"
                        tick={{ fontSize: 11 }}
                      />
                      <YAxis 
                        stroke="#6b7280"
                        domain={[0, 100]}
                        tick={{ fontSize: 11 }}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#ffffff',
                          border: '1px solid #e0e0e0',
                          borderRadius: '6px'
                        }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="score" 
                        stroke="#dc3545" 
                        strokeWidth={2}
                        fill="url(#riskGradient)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </Card>

                {/* Event Statistics */}
                <Card className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Shield className="h-5 w-5 text-primary" />
                    <h3>Event Breakdown</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { 
                        label: 'Transactions', 
                        count: selectedCase.events.filter(e => e.type === 'transaction').length,
                        icon: CreditCard,
                        color: 'text-blue-600'
                      },
                      { 
                        label: 'Alerts', 
                        count: selectedCase.events.filter(e => e.type === 'alert').length,
                        icon: AlertTriangle,
                        color: 'text-orange-600'
                      },
                      { 
                        label: 'Analyst Actions', 
                        count: selectedCase.events.filter(e => e.type === 'analyst_action').length,
                        icon: User,
                        color: 'text-purple-600'
                      },
                      { 
                        label: 'System Decisions', 
                        count: selectedCase.events.filter(e => e.type === 'system_decision').length,
                        icon: Bot,
                        color: 'text-green-600'
                      },
                    ].map((stat, i) => (
                      <div key={i} className="p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <stat.icon className={`h-4 w-4 ${stat.color}`} />
                          <span className="text-sm text-muted-foreground">{stat.label}</span>
                        </div>
                        <p className="text-2xl font-medium">{stat.count}</p>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Event Log */}
                <Card className="p-6 lg:col-span-2">
                  <div className="flex items-center gap-2 mb-4">
                    <FileText className="h-5 w-5 text-primary" />
                    <h3>Complete Event Log</h3>
                    <Badge variant="secondary" className="ml-auto">
                      Showing up to event {currentEventIndex + 1}
                    </Badge>
                  </div>
                  <ScrollArea className="h-96">
                    <div className="space-y-3">
                      {selectedCase.events.slice(0, currentEventIndex + 1).map((event, index) => (
                        <div
                          key={event.id}
                          className={`flex items-start gap-3 p-3 rounded-lg transition-all ${
                            index === currentEventIndex
                              ? 'bg-primary/10 border border-primary'
                              : 'bg-muted/30'
                          }`}
                        >
                          <div className="flex flex-col items-center gap-1">
                            <div className={`p-2 rounded-lg ${
                              index === currentEventIndex ? 'bg-primary text-primary-foreground' : 'bg-background'
                            }`}>
                              {getEventIcon(event.type)}
                            </div>
                            {index < currentEventIndex && (
                              <div className="h-full w-0.5 bg-border" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <p className="font-medium text-sm truncate">{event.title}</p>
                              <span className="text-xs text-muted-foreground whitespace-nowrap">
                                {event.timestamp.toLocaleTimeString()}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">{event.description}</p>
                            <div className="mt-2 flex items-center gap-2 flex-wrap">
                              <Badge variant="outline" className="text-xs">
                                {event.type.replace('_', ' ')}
                              </Badge>
                              {event.severity && (
                                <Badge 
                                  variant="outline" 
                                  className={`text-xs ${getSeverityColor(event.severity)}`}
                                >
                                  {event.severity}
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </Card>

                {/* Analyst Notes */}
                <Card className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <FileText className="h-5 w-5 text-primary" />
                    <h3>Analyst Notes</h3>
                  </div>
                  <div className="space-y-2">
                    {selectedCase.analystNotes.map((note, i) => (
                      <div key={i} className="flex items-start gap-2 p-3 bg-muted/50 rounded-lg">
                        <Eye className="h-4 w-4 text-muted-foreground mt-0.5" />
                        <p className="text-sm">{note}</p>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Learning Points */}
                <Card className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <h3>Key Learning Points</h3>
                  </div>
                  <div className="space-y-2">
                    {selectedCase.learningPoints.map((point, i) => (
                      <div key={i} className="flex items-start gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                        <p className="text-sm text-green-900">{point}</p>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Outcome Summary */}
                <Card className="p-6 lg:col-span-2">
                  <div className="flex items-center gap-2 mb-4">
                    {selectedCase.status === 'confirmed_fraud' ? (
                      <XCircle className="h-5 w-5 text-red-600" />
                    ) : (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    )}
                    <h3>Final Outcome & Impact</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-sm text-muted-foreground mb-2">Decision</p>
                      <p className="font-medium">{selectedCase.outcome.finalDecision}</p>
                    </div>
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-sm text-green-700 mb-2">Amount Recovered</p>
                      <p className="text-2xl font-medium text-green-800">
                        S${selectedCase.outcome.amountRecovered.toFixed(2)}
                      </p>
                      <p className="text-xs text-green-600 mt-1">
                        {((selectedCase.outcome.amountRecovered / selectedCase.totalAmount) * 100).toFixed(1)}% of total
                      </p>
                    </div>
                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm text-red-700 mb-2">Amount Lost</p>
                      <p className="text-2xl font-medium text-red-800">
                        S${selectedCase.outcome.amountLost.toFixed(2)}
                      </p>
                      <p className="text-xs text-red-600 mt-1">
                        {((selectedCase.outcome.amountLost / selectedCase.totalAmount) * 100).toFixed(1)}% of total
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </>
          ) : (
            <Card className="p-12 text-center">
              <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="mb-2">No Case Selected</h3>
              <p className="text-muted-foreground">
                Select a case from the list to start replaying its timeline
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
