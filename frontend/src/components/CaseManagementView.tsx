import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Textarea } from "./ui/textarea";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  MapPin,
  Smartphone,
  TrendingUp,
  User,
  FileText,
  AlertCircle,
  Shield,
  Activity,
  ExternalLink,
  Flag,
  UserCheck,
  Ban,
  CheckCheck,
} from "lucide-react";

interface CaseManagementViewProps {
  onBack: () => void;
}

export function CaseManagementView({ onBack }: CaseManagementViewProps) {
  const [caseStatus, setCaseStatus] = useState("investigating");
  const [assignee, setAssignee] = useState("unassigned");
  const [notes, setNotes] = useState("");

  // Mock case data
  const caseData = {
    caseId: "FRD-2024-001847",
    title: "Coordinated Account Takeover Pattern",
    createdAt: "2024-10-23 14:23:45 UTC",
    priority: "high",
    riskScore: 87,
    transactionCount: 4,
    totalAmount: 14247.98,
    affectedAccounts: 4,
    suspectDevices: 3,
  };

  const transactions = [
    {
      id: "TXN-891245",
      timestamp: "2024-10-23 14:15:32",
      customer: "Sarah Johnson",
      customerId: "CUST-45891",
      amount: 2499.99,
      merchant: "ElectronicsHub",
      location: "Singapore",
      device: "iPhone 14 Pro",
      deviceId: "DEV-A1B2C3",
      tokenType: "Apple Pay",
      riskScore: 92,
      flags: ["Device Anomaly", "Location Jump", "High Value"],
    },
    {
      id: "TXN-891246",
      timestamp: "2024-10-23 14:18:47",
      customer: "Michael Chen",
      customerId: "CUST-78234",
      amount: 4899.00,
      merchant: "TechGear Pro",
      location: "Singapore",
      device: "Samsung Galaxy S23",
      deviceId: "DEV-X7Y8Z9",
      tokenType: "Google Pay",
      riskScore: 89,
      flags: ["New Device", "Velocity Spike", "High Value"],
    },
    {
      id: "TXN-891247",
      timestamp: "2024-10-23 14:22:13",
      customer: "Emma Williams",
      customerId: "CUST-23456",
      amount: 3299.99,
      merchant: "GadgetStore",
      location: "Singapore",
      device: "iPhone 14 Pro",
      deviceId: "DEV-A1B2C3",
      tokenType: "Apple Pay",
      riskScore: 85,
      flags: ["Shared Device", "Pattern Match"],
    },
    {
      id: "TXN-891248",
      timestamp: "2024-10-23 14:25:58",
      customer: "David Martinez",
      customerId: "CUST-67890",
      amount: 3549.00,
      merchant: "ElectronicsHub",
      location: "Singapore",
      device: "Google Pixel 8",
      deviceId: "DEV-M4N5P6",
      tokenType: "Network Token",
      riskScore: 81,
      flags: ["Merchant Repeat", "Time Pattern"],
    },
  ];

  const evidenceFindings = [
    {
      category: "Device Fingerprint Analysis",
      icon: Smartphone,
      severity: "critical",
      findings: [
        "Device DEV-A1B2C3 used across 2 different customer accounts (Sarah Johnson, Emma Williams)",
        "All devices show VPN/proxy characteristics originating from Singapore data center",
        "Browser fingerprints indicate automated/scripted behavior",
        "Device metadata inconsistencies suggest spoofing attempts",
      ],
    },
    {
      category: "Geographic Pattern",
      icon: MapPin,
      severity: "high",
      findings: [
        "Impossible travel detected: Sarah Johnson's account showed activity in New York 45 minutes before Singapore transaction",
        "All 4 transactions originated from same /24 IP subnet in Singapore",
        "IP addresses trace to known VPN service provider",
        "Location data inconsistent with customer profile history",
      ],
    },
    {
      category: "Velocity Analysis",
      icon: TrendingUp,
      severity: "high",
      findings: [
        "4 high-value transactions within 11-minute window (avg: 1 per 2.75 min)",
        "Transaction amounts 340% above customer baseline averages",
        "Merchant selection pattern matches known fraud rings",
        "Time-of-day clustering unusual for legitimate shopping behavior",
      ],
    },
    {
      category: "Behavioral Indicators",
      icon: Activity,
      severity: "medium",
      findings: [
        "No browsing activity prior to checkout (direct cart access)",
        "Identical shipping addresses despite different billing addresses",
        "Rush shipping selected on all transactions",
        "Customer service interaction patterns differ from account history",
      ],
    },
  ];

  const recommendedActions = [
    {
      action: "Block identified devices",
      priority: "immediate",
      status: "pending",
      description: "Add DEV-A1B2C3, DEV-X7Y8Z9, DEV-M4N5P6 to device blocklist",
    },
    {
      action: "Freeze affected accounts",
      priority: "immediate",
      status: "pending",
      description: "Temporary freeze on CUST-45891, CUST-78234, CUST-23456, CUST-67890",
    },
    {
      action: "Contact customers",
      priority: "high",
      status: "pending",
      description: "Verify transactions with account holders via registered contact methods",
    },
    {
      action: "Merchant notification",
      priority: "high",
      status: "pending",
      description: "Alert ElectronicsHub and TechGear Pro to hold shipments pending verification",
    },
    {
      action: "Network analysis",
      priority: "medium",
      status: "pending",
      description: "Expand investigation to identify other potentially compromised accounts from same IP range",
    },
  ];

  const activityLog = [
    {
      timestamp: "2024-10-23 14:28:15",
      user: "System",
      action: "Case created automatically via ML pattern detection",
    },
    {
      timestamp: "2024-10-23 14:28:45",
      user: "System",
      action: "Risk score calculated: 87/100",
    },
    {
      timestamp: "2024-10-23 14:29:02",
      user: "System",
      action: "Evidence collected from 4 transactions",
    },
  ];

  const handleStatusChange = (value: string) => {
    setCaseStatus(value);
  };

  const handleAssigneeChange = (value: string) => {
    setAssignee(value);
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
      investigating: { label: "Investigating", variant: "default" },
      pending: { label: "Pending Review", variant: "secondary" },
      resolved: { label: "Resolved", variant: "outline" },
      closed: { label: "Closed", variant: "outline" },
    };
    
    const config = statusConfig[status] || statusConfig.investigating;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    const priorityConfig: Record<string, { label: string; variant: "default" | "destructive" }> = {
      high: { label: "High Priority", variant: "destructive" },
      medium: { label: "Medium Priority", variant: "default" },
      low: { label: "Low Priority", variant: "outline" as any },
    };
    
    const config = priorityConfig[priority] || priorityConfig.medium;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const getSeverityColor = (severity: string) => {
    const colors: Record<string, string> = {
      critical: "text-red-600 bg-red-50 border-red-200",
      high: "text-orange-600 bg-orange-50 border-orange-200",
      medium: "text-yellow-600 bg-yellow-50 border-yellow-200",
      low: "text-blue-600 bg-blue-50 border-blue-200",
    };
    return colors[severity] || colors.medium;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm" onClick={onBack}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                <Separator orientation="vertical" className="h-6" />
                <h2 className="text-muted-foreground">{caseData.caseId}</h2>
              </div>
              <h1 className="mt-2">{caseData.title}</h1>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {caseData.createdAt}
                </div>
                <Separator orientation="vertical" className="h-4" />
                <div className="flex items-center gap-2">
                  {getPriorityBadge(caseData.priority)}
                  {getStatusBadge(caseStatus)}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Assign to:</label>
                <Select value={assignee} onValueChange={handleAssigneeChange}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unassigned">Unassigned</SelectItem>
                    <SelectItem value="analyst1">James Wilson</SelectItem>
                    <SelectItem value="analyst2">Maria Garcia</SelectItem>
                    <SelectItem value="analyst3">Robert Kim</SelectItem>
                    <SelectItem value="analyst4">Lisa Anderson</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Status:</label>
                <Select value={caseStatus} onValueChange={handleStatusChange}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="investigating">Investigating</SelectItem>
                    <SelectItem value="pending">Pending Review</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-5 gap-4 mt-6 pt-6 border-t">
            <div className="text-center">
              <div className="text-3xl text-destructive mb-1">{caseData.riskScore}</div>
              <div className="text-sm text-muted-foreground">Risk Score</div>
            </div>
            <div className="text-center">
              <div className="text-3xl text-primary mb-1">{caseData.transactionCount}</div>
              <div className="text-sm text-muted-foreground">Transactions</div>
            </div>
            <div className="text-center">
              <div className="text-3xl text-foreground mb-1">${caseData.totalAmount.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Total Amount</div>
            </div>
            <div className="text-center">
              <div className="text-3xl text-foreground mb-1">{caseData.affectedAccounts}</div>
              <div className="text-sm text-muted-foreground">Affected Accounts</div>
            </div>
            <div className="text-center">
              <div className="text-3xl text-foreground mb-1">{caseData.suspectDevices}</div>
              <div className="text-sm text-muted-foreground">Suspect Devices</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="evidence">Evidence</TabsTrigger>
          <TabsTrigger value="actions">Actions</TabsTrigger>
          <TabsTrigger value="activity">Activity Log</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Executive Summary */}
          <Card>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-primary" />
                <h3>Executive Summary</h3>
              </div>
              <div className="space-y-3 text-sm">
                <p>
                  <strong>Pattern Detected:</strong> Coordinated account takeover attack targeting high-value
                  electronics purchases across multiple customer accounts.
                </p>
                <p>
                  <strong>Attack Vector:</strong> Compromised credentials used with VPN/proxy infrastructure
                  to simulate legitimate transactions. Evidence suggests organized fraud ring operation.
                </p>
                <p>
                  <strong>Timeline:</strong> All 4 transactions occurred within an 11-minute window on October 23, 2024,
                  between 14:15-14:25 UTC, originating from Singapore data center.
                </p>
                <p>
                  <strong>Impact Assessment:</strong> $14,247.98 at risk across 4 customer accounts. All transactions
                  pending fulfillment. Immediate action required to prevent financial loss.
                </p>
              </div>
            </div>
          </Card>

          {/* Quick Evidence Snapshot */}
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-primary" />
                  <h3>Key Risk Indicators</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-sm">Device Sharing</div>
                      <div className="text-xs text-muted-foreground">
                        Same device used across 2 different accounts
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-sm">Impossible Travel</div>
                      <div className="text-xs text-muted-foreground">
                        NY to Singapore in 45 minutes detected
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-sm">VPN/Proxy Usage</div>
                      <div className="text-xs text-muted-foreground">
                        All IPs trace to known VPN provider
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-sm">Velocity Spike</div>
                      <div className="text-xs text-muted-foreground">
                        Transaction rate 340% above baseline
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <Card>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Flag className="w-5 h-5 text-primary" />
                  <h3>Recommended Actions</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-md">
                    <div className="flex items-center gap-2">
                      <Ban className="w-4 h-4 text-red-600" />
                      <span className="text-sm">Block suspect devices</span>
                    </div>
                    <Badge variant="destructive" className="text-xs">Immediate</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-md">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      <span className="text-sm">Freeze affected accounts</span>
                    </div>
                    <Badge variant="destructive" className="text-xs">Immediate</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-orange-50 border border-orange-200 rounded-md">
                    <div className="flex items-center gap-2">
                      <UserCheck className="w-4 h-4 text-orange-600" />
                      <span className="text-sm">Contact customers</span>
                    </div>
                    <Badge variant="outline" className="text-xs">High</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-orange-50 border border-orange-200 rounded-md">
                    <div className="flex items-center gap-2">
                      <ExternalLink className="w-4 h-4 text-orange-600" />
                      <span className="text-sm">Notify merchants</span>
                    </div>
                    <Badge variant="outline" className="text-xs">High</Badge>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-4">
          <Card>
            <div className="p-6">
              <h3 className="mb-4">Suspect Transactions ({transactions.length})</h3>
              <ScrollArea className="h-[600px]">
                <div className="space-y-4">
                  {transactions.map((txn, index) => (
                    <Card key={txn.id} className="border-l-4 border-l-destructive">
                      <div className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h4>{txn.id}</h4>
                              <Badge variant="destructive">Risk: {txn.riskScore}</Badge>
                            </div>
                            <div className="text-sm text-muted-foreground">{txn.timestamp}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-xl">${txn.amount.toLocaleString()}</div>
                            <div className="text-sm text-muted-foreground">{txn.merchant}</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div>
                            <div className="text-xs text-muted-foreground mb-1">Customer</div>
                            <div className="text-sm flex items-center gap-2">
                              <User className="w-3 h-3" />
                              {txn.customer}
                              <span className="text-xs text-muted-foreground">({txn.customerId})</span>
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-muted-foreground mb-1">Device</div>
                            <div className="text-sm flex items-center gap-2">
                              <Smartphone className="w-3 h-3" />
                              {txn.device}
                              <span className="text-xs text-muted-foreground">({txn.deviceId})</span>
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-muted-foreground mb-1">Location</div>
                            <div className="text-sm flex items-center gap-2">
                              <MapPin className="w-3 h-3" />
                              {txn.location}
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-muted-foreground mb-1">Payment Method</div>
                            <div className="text-sm">
                              <Badge variant="outline">{txn.tokenType}</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {txn.flags.map((flag, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              <AlertTriangle className="w-3 h-3 mr-1" />
                              {flag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="evidence" className="space-y-4">
          {evidenceFindings.map((evidence, index) => (
            <Card key={index}>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <evidence.icon className="w-5 h-5 text-primary" />
                    <h3>{evidence.category}</h3>
                  </div>
                  <Badge
                    variant={evidence.severity === "critical" || evidence.severity === "high" ? "destructive" : "outline"}
                  >
                    {evidence.severity.toUpperCase()}
                  </Badge>
                </div>
                <div className="space-y-2">
                  {evidence.findings.map((finding, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-md border ${getSeverityColor(evidence.severity)}`}
                    >
                      <div className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-current mt-2 flex-shrink-0" />
                        <p className="text-sm">{finding}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="actions" className="space-y-4">
          <Card>
            <div className="p-6">
              <h3 className="mb-4">Recommended Actions</h3>
              <div className="space-y-3">
                {recommendedActions.map((action, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4>{action.action}</h4>
                        <Badge
                          variant={action.priority === "immediate" ? "destructive" : "outline"}
                          className="text-xs"
                        >
                          {action.priority}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {action.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{action.description}</p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button size="sm" variant="outline">
                        Review
                      </Button>
                      <Button size="sm">
                        Execute
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Bulk Actions */}
          <Card>
            <div className="p-6">
              <h3 className="mb-4">Bulk Case Actions</h3>
              <div className="flex gap-3">
                <Button variant="destructive">
                  <Ban className="w-4 h-4 mr-2" />
                  Block All Devices
                </Button>
                <Button variant="destructive">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Freeze All Accounts
                </Button>
                <Button>
                  <UserCheck className="w-4 h-4 mr-2" />
                  Contact All Customers
                </Button>
                <Button variant="outline">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Notify Merchants
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4">
          <Card>
            <div className="p-6">
              <h3 className="mb-4">Case Activity Log</h3>
              <ScrollArea className="h-[400px]">
                <div className="space-y-4">
                  {activityLog.map((log, index) => (
                    <div key={index} className="flex gap-4 pb-4 border-b last:border-b-0">
                      <div className="flex-shrink-0">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm">{log.user}</span>
                          <span className="text-xs text-muted-foreground">{log.timestamp}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{log.action}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </Card>

          {/* Add Notes */}
          <Card>
            <div className="p-6">
              <h3 className="mb-4">Add Case Notes</h3>
              <Textarea
                placeholder="Enter your investigation notes, observations, or actions taken..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mb-3"
                rows={4}
              />
              <Button>
                <CheckCheck className="w-4 h-4 mr-2" />
                Add Note
              </Button>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Bar */}
      <Card>
        <div className="p-4 flex items-center justify-between">
          <div className="flex gap-3">
            <Button variant="outline" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Analysis
            </Button>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              Save Progress
            </Button>
            <Button variant="outline">
              Create Case in Clari5
            </Button>
            <Button>
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Mark as Resolved
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
