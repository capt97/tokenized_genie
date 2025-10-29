import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";
import {
  ArrowLeft,
  FileText,
  Clock,
  MapPin,
  CreditCard,
  AlertTriangle,
  TrendingUp,
  Shield,
  Activity,
  User,
  Smartphone,
  DollarSign,
  Calendar,
  Globe,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Info,
} from "lucide-react";

interface DeepTransactionAnalysisProps {
  onBack: () => void;
}

export function DeepTransactionAnalysis({ onBack }: DeepTransactionAnalysisProps) {
  // Mock transaction data
  const transaction = {
    id: "TKN-AAPL-NYC-4821",
    tokenType: "Apple Pay",
    amount: 2499.00,
    merchant: "ElectronicsNYC",
    timestamp: "2025-01-15 14:32:18",
    authCode: "AUTH-923847",
    status: "flagged",
    riskScore: 87,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <div className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <Button variant="ghost" size="sm" onClick={onBack} className="mb-4 -ml-3">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Analysis
              </Button>
              <div className="flex items-center gap-3 mb-2">
                <FileText className="w-6 h-6 text-primary" />
                <h1>Deep Transaction Analysis</h1>
              </div>
              <p className="text-muted-foreground">
                Comprehensive AI-powered analysis of transaction {transaction.id}
              </p>
            </div>
            <div className="text-right">
              <Badge variant="destructive" className="text-base px-4 py-2">
                Risk Score: {transaction.riskScore}
              </Badge>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Transaction Details */}
        <div className="lg:col-span-1 space-y-6">
          {/* Transaction Summary */}
          <Card>
            <div className="p-6">
              <h3 className="mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary" />
                Transaction Details
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Transaction ID</div>
                  <div className="font-mono text-sm">{transaction.id}</div>
                </div>
                <Separator />
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Payment Method</div>
                  <Badge variant="outline">{transaction.tokenType}</Badge>
                </div>
                <Separator />
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Amount</div>
                  <div className="text-2xl text-primary">S${transaction.amount.toLocaleString()}</div>
                </div>
                <Separator />
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Merchant</div>
                  <div>{transaction.merchant}</div>
                </div>
                <Separator />
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Timestamp</div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4" />
                    {transaction.timestamp}
                  </div>
                </div>
                <Separator />
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Authorization Code</div>
                  <div className="font-mono text-sm">{transaction.authCode}</div>
                </div>
              </div>
            </div>
          </Card>

          {/* Quick Risk Assessment */}
          <Card>
            <div className="p-6">
              <h3 className="mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Risk Assessment
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">Overall Risk</span>
                    <span className="text-sm">{transaction.riskScore}/100</span>
                  </div>
                  <Progress value={transaction.riskScore} className="h-2" />
                </div>
                <Separator />
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Amount Anomaly</span>
                    <Badge variant="destructive">High</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Geographic Risk</span>
                    <Badge variant="destructive">High</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Behavioral Risk</span>
                    <Badge className="bg-orange-500">Medium</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Device Trust</span>
                    <Badge className="bg-orange-500">Medium</Badge>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <Card>
            <div className="p-6">
              <h3 className="mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Button variant="destructive" className="w-full">
                  <XCircle className="w-4 h-4 mr-2" />
                  Block Transaction
                </Button>
                <Button variant="outline" className="w-full">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  Request Verification
                </Button>
                <Button variant="outline" className="w-full">
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Approve & Whitelist
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column - Analysis Details */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="summary" className="w-full">
            <TabsList className="grid grid-cols-5 w-full">
              <TabsTrigger value="summary">Summary</TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="geographic">Geographic</TabsTrigger>
              <TabsTrigger value="token">Token</TabsTrigger>
              <TabsTrigger value="context">Context</TabsTrigger>
            </TabsList>

            {/* Summary Tab */}
            <TabsContent value="summary" className="space-y-6">
              <Card>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <FileText className="w-5 h-5 text-primary" />
                    <h3>AI-Generated Summary</h3>
                  </div>
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
                    <div className="flex gap-3">
                      <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div className="space-y-2 text-sm text-amber-900">
                        <p className="leading-relaxed">
                          This Apple Pay transaction is <strong>highly suspicious</strong>. The customer typically
                          makes purchases between S$50-200 at electronics stores, with their largest previous
                          purchase being S$650 for a phone upgrade 18 months ago.
                        </p>
                        <p className="leading-relaxed">
                          This transaction is <strong>12x their average</strong> and occurred minutes after
                          similar high-value transactions in other states. The merchant is legitimate but has
                          been associated with gift card fraud schemes.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 border border-border rounded-lg">
                      <div className="text-xs text-muted-foreground mb-1">Customer Average</div>
                      <div className="text-2xl">S$127</div>
                      <div className="text-xs text-muted-foreground mt-1">Over 42 transactions</div>
                    </div>
                    <div className="p-4 border border-border rounded-lg">
                      <div className="text-xs text-muted-foreground mb-1">This Transaction</div>
                      <div className="text-2xl text-destructive">S$2,499</div>
                      <div className="text-xs text-destructive mt-1">12x higher than average</div>
                    </div>
                    <div className="p-4 border border-border rounded-lg">
                      <div className="text-xs text-muted-foreground mb-1">Previous Maximum</div>
                      <div className="text-2xl">S$650</div>
                      <div className="text-xs text-muted-foreground mt-1">18 months ago</div>
                    </div>
                    <div className="p-4 border border-border rounded-lg">
                      <div className="text-xs text-muted-foreground mb-1">Fraud Rate</div>
                      <div className="text-2xl text-green-600">0.0%</div>
                      <div className="text-xs text-muted-foreground mt-1">Until today</div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Key Findings */}
              <Card>
                <div className="p-6">
                  <h3 className="mb-4">Key Risk Indicators</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-red-900">Biometric Authentication Not Used</div>
                        <div className="text-sm text-red-700 mt-1">
                          Apple Pay transaction completed without Face ID or Touch ID verification
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-red-900">Impossible Travel Pattern</div>
                        <div className="text-sm text-red-700 mt-1">
                          Last verified location was Singapore 2 hours ago; requires minimum 3.5 hours to reach Manila
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                      <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-orange-900">Recent Account Changes</div>
                        <div className="text-sm text-orange-700 mt-1">
                          Email change request 2 days ago (unverified), password reset 1 hour before transaction
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                      <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-orange-900">Merchant Risk Profile</div>
                        <div className="text-sm text-orange-700 mt-1">
                          ElectronicsNYC has been associated with gift card fraud schemes in the past 6 months
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>

            {/* Timeline Tab */}
            <TabsContent value="timeline" className="space-y-6">
              <Card>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="w-5 h-5 text-primary" />
                    <h3>Timeline Context</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-6">
                    Chronological view of events leading up to and following this transaction
                  </p>

                  <div className="relative space-y-6">
                    {/* Timeline line */}
                    <div className="absolute left-[27px] top-0 bottom-0 w-0.5 bg-border" />

                    {/* Timeline items */}
                    <div className="relative flex gap-4">
                      <div className="flex items-center justify-center w-14 flex-shrink-0">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 border-2 border-green-500 z-10">
                          <Activity className="w-4 h-4 text-green-600" />
                        </div>
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="bg-card border border-border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">Normal Usage Pattern</span>
                            <span className="text-sm text-muted-foreground">T-30 days</span>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            42 transactions with average amount of S$127
                          </div>
                          <div className="mt-2 flex gap-2">
                            <Badge variant="outline" className="text-xs">Normal</Badge>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="relative flex gap-4">
                      <div className="flex items-center justify-center w-14 flex-shrink-0">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-yellow-100 border-2 border-yellow-500 z-10">
                          <TrendingUp className="w-4 h-4 text-yellow-600" />
                        </div>
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="bg-card border border-border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">Frequency Increase Detected</span>
                            <span className="text-sm text-muted-foreground">T-7 days</span>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Slight increase in transaction frequency, monitoring triggered
                          </div>
                          <div className="mt-2 flex gap-2">
                            <Badge className="bg-yellow-500 text-xs">Watch</Badge>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="relative flex gap-4">
                      <div className="flex items-center justify-center w-14 flex-shrink-0">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 border-2 border-orange-500 z-10">
                          <User className="w-4 h-4 text-orange-600" />
                        </div>
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="bg-card border border-border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">Email Change Request</span>
                            <span className="text-sm text-muted-foreground">T-2 days</span>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Customer requested email change (verification pending)
                          </div>
                          <div className="mt-2 flex gap-2">
                            <Badge variant="destructive" className="text-xs">Unverified</Badge>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="relative flex gap-4">
                      <div className="flex items-center justify-center w-14 flex-shrink-0">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-red-100 border-2 border-red-500 z-10">
                          <AlertTriangle className="w-4 h-4 text-red-600" />
                        </div>
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="bg-card border border-border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">Password Reset Completed</span>
                            <span className="text-sm text-muted-foreground">T-1 hour</span>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Account password was reset via email link
                          </div>
                          <div className="mt-2 flex gap-2">
                            <Badge variant="destructive" className="text-xs">Critical</Badge>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="relative flex gap-4">
                      <div className="flex items-center justify-center w-14 flex-shrink-0">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-red-100 border-4 border-red-600 z-10 animate-pulse">
                          <CreditCard className="w-4 h-4 text-red-600" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="bg-red-50 border-2 border-red-500 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-red-900">Current Suspicious Transaction</span>
                            <span className="text-sm text-red-700">T-0 (Now)</span>
                          </div>
                          <div className="text-sm text-red-700">
                            S$2,499.00 transaction at ElectronicsNYC flagged for review
                          </div>
                          <div className="mt-2 flex gap-2">
                            <Badge variant="destructive" className="text-xs">Flagged</Badge>
                            <Badge variant="destructive" className="text-xs">High Risk</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>

            {/* Geographic Tab */}
            <TabsContent value="geographic" className="space-y-6">
              <Card>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-5 h-5 text-primary" />
                    <h3>Geographic Intelligence</h3>
                  </div>

                  <div className="space-y-6">
                    {/* Location Comparison */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <MapPin className="w-4 h-4 text-green-600" />
                          <span className="font-medium text-green-900">Customer Home</span>
                        </div>
                        <div className="text-sm text-green-700 mb-1">Singapore</div>
                        <div className="text-xs text-green-600 font-mono">1.3521°N, 103.8198°E</div>
                        <div className="mt-2">
                          <Badge variant="outline" className="text-xs bg-green-100 border-green-300">
                            Verified Location
                          </Badge>
                        </div>
                      </div>

                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <MapPin className="w-4 h-4 text-red-600" />
                          <span className="font-medium text-red-900">Transaction Location</span>
                        </div>
                        <div className="text-sm text-red-700 mb-1">Manila, Philippines</div>
                        <div className="text-xs text-red-600 font-mono">14.5995°N, 120.9842°E</div>
                        <div className="mt-2">
                          <Badge variant="destructive" className="text-xs">
                            Suspicious
                          </Badge>
                        </div>
                      </div>
                    </div>

                    {/* Distance & Travel Analysis */}
                    <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium text-amber-900 mb-2">Impossible Travel Detected</div>
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <div className="text-xs text-amber-700 mb-1">Distance</div>
                              <div className="font-medium text-amber-900">2,400 km</div>
                            </div>
                            <div>
                              <div className="text-xs text-amber-700 mb-1">Min. Travel Time</div>
                              <div className="font-medium text-amber-900">3.5 hours</div>
                            </div>
                            <div>
                              <div className="text-xs text-amber-700 mb-1">Actual Time</div>
                              <div className="font-medium text-red-600">2 hours</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Location History */}
                    <div>
                      <h4 className="mb-3">Recent Location History</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                          <div className="flex items-center gap-3">
                            <Globe className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <div className="text-sm font-medium">Singapore</div>
                              <div className="text-xs text-muted-foreground">2 hours ago</div>
                            </div>
                          </div>
                          <Badge variant="outline" className="text-xs">Verified</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                          <div className="flex items-center gap-3">
                            <Globe className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <div className="text-sm font-medium">Singapore</div>
                              <div className="text-xs text-muted-foreground">Yesterday</div>
                            </div>
                          </div>
                          <Badge variant="outline" className="text-xs">Verified</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                          <div className="flex items-center gap-3">
                            <Globe className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <div className="text-sm font-medium">Kuala Lumpur, Malaysia</div>
                              <div className="text-xs text-muted-foreground">3 days ago</div>
                            </div>
                          </div>
                          <Badge variant="outline" className="text-xs">Verified</Badge>
                        </div>
                      </div>
                    </div>

                    {/* IP Analysis */}
                    <div>
                      <h4 className="mb-3">IP Address Analysis</h4>
                      <div className="p-4 border border-border rounded-lg">
                        <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                          <div>
                            <div className="text-xs text-muted-foreground mb-1">IP Address</div>
                            <div className="font-mono">198.51.100.42</div>
                          </div>
                          <div>
                            <div className="text-xs text-muted-foreground mb-1">ISP</div>
                            <div>Verizon Wireless</div>
                          </div>
                          <div>
                            <div className="text-xs text-muted-foreground mb-1">City</div>
                            <div>Manila, Philippines</div>
                          </div>
                          <div>
                            <div className="text-xs text-muted-foreground mb-1">Connection Type</div>
                            <div>Mobile (5G)</div>
                          </div>
                        </div>
                        <Badge variant="outline" className="text-xs">Clean IP</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>

            {/* Token Tab */}
            <TabsContent value="token" className="space-y-6">
              <Card>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <CreditCard className="w-5 h-5 text-primary" />
                    <h3>Token Lifecycle Analysis</h3>
                  </div>

                  <div className="space-y-6">
                    {/* Token Overview */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 border border-border rounded-lg">
                        <div className="text-xs text-muted-foreground mb-1">Token Created</div>
                        <div className="text-xl mb-1">Aug 15, 2023</div>
                        <div className="text-xs text-muted-foreground">16 months ago</div>
                      </div>
                      <div className="p-4 border border-border rounded-lg">
                        <div className="text-xs text-muted-foreground mb-1">Total Transactions</div>
                        <div className="text-xl mb-1">287</div>
                        <div className="text-xs text-muted-foreground">Lifetime</div>
                      </div>
                      <div className="p-4 border border-border rounded-lg">
                        <div className="text-xs text-muted-foreground mb-1">Fraud Rate</div>
                        <div className="text-xl text-green-600 mb-1">0.0%</div>
                        <div className="text-xs text-muted-foreground">Until today</div>
                      </div>
                      <div className="p-4 border border-border rounded-lg">
                        <div className="text-xs text-muted-foreground mb-1">Device Type</div>
                        <div className="text-xl mb-1">
                          <Smartphone className="w-6 h-6" />
                        </div>
                        <div className="text-xs text-muted-foreground">iPhone 14 Pro</div>
                      </div>
                    </div>

                    {/* Critical Alert */}
                    <div className="p-4 bg-red-50 border-2 border-red-500 rounded-lg">
                      <div className="flex items-start gap-3">
                        <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium text-red-900 mb-2">Biometric Authentication NOT USED</div>
                          <p className="text-sm text-red-700 mb-3">
                            This Apple Pay transaction was completed without Face ID or Touch ID verification.
                            This is a critical security indicator as Apple Pay normally requires biometric
                            authentication for transactions.
                          </p>
                          <Badge variant="destructive">Critical Security Alert</Badge>
                        </div>
                      </div>
                    </div>

                    {/* Token Statistics */}
                    <div>
                      <h4 className="mb-3">Usage Statistics</h4>
                      <div className="space-y-3">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm">Average Transaction Amount</span>
                            <span className="text-sm font-medium">S$127</span>
                          </div>
                          <Progress value={5} className="h-2" />
                        </div>
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm">This Transaction</span>
                            <span className="text-sm font-medium text-destructive">S$2,499</span>
                          </div>
                          <Progress value={100} className="h-2 [&>div]:bg-destructive" />
                        </div>
                      </div>
                    </div>

                    {/* Transaction History */}
                    <div>
                      <h4 className="mb-3">Recent Transaction History</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                          <div>
                            <div className="text-sm font-medium">ElectronicsNYC</div>
                            <div className="text-xs text-muted-foreground">Today, 14:32</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium text-destructive">S$2,499.00</div>
                            <Badge variant="destructive" className="text-xs">Flagged</Badge>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                          <div>
                            <div className="text-sm font-medium">Coffee Corner</div>
                            <div className="text-xs text-muted-foreground">Yesterday, 08:15</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">S$5.50</div>
                            <Badge variant="outline" className="text-xs">Approved</Badge>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                          <div>
                            <div className="text-sm font-medium">Grocery Store</div>
                            <div className="text-xs text-muted-foreground">2 days ago, 18:42</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">S$87.23</div>
                            <Badge variant="outline" className="text-xs">Approved</Badge>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                          <div>
                            <div className="text-sm font-medium">Gas Station</div>
                            <div className="text-xs text-muted-foreground">3 days ago, 12:20</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">S$45.00</div>
                            <Badge variant="outline" className="text-xs">Approved</Badge>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Device Information */}
                    <div>
                      <h4 className="mb-3">Device Information</h4>
                      <div className="p-4 border border-border rounded-lg space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Device Model</span>
                          <span className="text-sm font-medium">iPhone 14 Pro</span>
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">OS Version</span>
                          <span className="text-sm font-medium">iOS 17.2</span>
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Device ID</span>
                          <span className="text-sm font-mono">DEV-A1B2C3D4</span>
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Registered</span>
                          <span className="text-sm font-medium">Aug 15, 2023</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>

            {/* Context Tab */}
            <TabsContent value="context" className="space-y-6">
              <Card>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Info className="w-5 h-5 text-primary" />
                    <h3>Additional Context</h3>
                  </div>

                  <div className="space-y-6">
                    {/* Customer Profile */}
                    <div>
                      <h4 className="mb-3">Customer Profile</h4>
                      <div className="p-4 border border-border rounded-lg space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Account Age</span>
                          <span className="text-sm font-medium">3 years, 4 months</span>
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Lifetime Transactions</span>
                          <span className="text-sm font-medium">287</span>
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Total Spent</span>
                          <span className="text-sm font-medium">S$36,449</span>
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Account Status</span>
                          <Badge variant="outline" className="text-xs">Active</Badge>
                        </div>
                      </div>
                    </div>

                    {/* Merchant Information */}
                    <div>
                      <h4 className="mb-3">Merchant Information</h4>
                      <div className="p-4 border border-border rounded-lg space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Merchant Name</span>
                          <span className="text-sm font-medium">ElectronicsNYC</span>
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Category</span>
                          <span className="text-sm font-medium">Electronics Retail</span>
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Risk Level</span>
                          <Badge className="bg-orange-500 text-xs">Medium</Badge>
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Notes</span>
                          <span className="text-sm text-muted-foreground">Associated with gift card fraud</span>
                        </div>
                      </div>
                    </div>

                    {/* Related Alerts */}
                    <div>
                      <h4 className="mb-3">Related Alerts & Activities</h4>
                      <div className="space-y-2">
                        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                          <div className="flex items-start gap-2">
                            <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                              <div className="text-sm font-medium text-red-900">Account Compromise Alert</div>
                              <div className="text-xs text-red-700 mt-1">
                                Password reset + high-value transaction pattern detected
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                          <div className="flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                              <div className="text-sm font-medium text-orange-900">Velocity Alert</div>
                              <div className="text-xs text-orange-700 mt-1">
                                Transaction amount exceeds 90-day maximum by 12x
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                          <div className="flex items-start gap-2">
                            <Info className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                              <div className="text-sm font-medium text-yellow-900">Merchant Watch List</div>
                              <div className="text-xs text-yellow-700 mt-1">
                                ElectronicsNYC added to watch list 3 months ago
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Recommendations */}
                    <div>
                      <h4 className="mb-3">Analyst Recommendations</h4>
                      <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                        <div className="space-y-3 text-sm">
                          <p className="leading-relaxed">
                            <strong>Recommended Action:</strong> Block this transaction immediately and contact
                            the customer via verified phone number to confirm transaction legitimacy.
                          </p>
                          <p className="leading-relaxed">
                            <strong>Next Steps:</strong>
                          </p>
                          <ul className="list-disc list-inside space-y-1 ml-2">
                            <li>Freeze account pending verification</li>
                            <li>Contact customer via registered phone number</li>
                            <li>Request government ID verification if customer confirms transaction</li>
                            <li>Monitor for similar patterns across other accounts</li>
                            <li>Report to merchant if fraud is confirmed</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
