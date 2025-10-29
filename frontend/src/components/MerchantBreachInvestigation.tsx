import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Separator } from "./ui/separator";
import {
  ArrowLeft,
  Store,
  AlertTriangle,
  TrendingDown,
  MapPin,
  DollarSign,
  Users,
  Shield,
  ChevronDown,
  Activity,
  TrendingUp,
  Clock,
  FileWarning,
  CheckCircle2,
  XCircle,
  Zap,
} from "lucide-react";

interface MerchantBreachInvestigationProps {
  onBack: () => void;
}

export function MerchantBreachInvestigation({ onBack }: MerchantBreachInvestigationProps) {
  const timelineEvents = [
    {
      time: "Jan 13, 02:00",
      event: "Initial breach",
      description: "API vulnerability exploited",
      severity: "critical",
    },
    {
      time: "Jan 13, 14:00",
      event: "Token harvesting begins",
      description: "3,420 tokens extracted",
      severity: "critical",
    },
    {
      time: "Jan 14, 03:00",
      event: "First fraudulent transaction",
      description: "Exploitation phase starts",
      severity: "high",
    },
    {
      time: "Jan 14, 06:00",
      event: "Fraud velocity increases",
      description: "Multiple transactions detected",
      severity: "high",
    },
    {
      time: "Jan 15, 14:35",
      event: "Current status",
      description: "Active exploitation ongoing",
      severity: "critical",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <div className="p-6">
          <Button variant="ghost" size="sm" onClick={onBack} className="mb-4 -ml-3">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Analysis
          </Button>
          
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-destructive/10 border-2 border-destructive">
                  <Store className="w-6 h-6 text-destructive" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h1>Merchant Breach Investigation Analysis & Investigation</h1>
                    <Badge variant="destructive" className="text-xs">Critical</Badge>
                  </div>
                  <p className="text-muted-foreground">
                    Comprehensive breach pattern discovery and impact assessment
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Merchant Info Bar */}
          <div className="mt-6 p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <div className="text-xs text-muted-foreground mb-1">Affected Merchant</div>
                <div className="font-mono">OnlineRetailer-X</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Analysis Period</div>
                <div>Last 48 hours</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Tokens at Risk</div>
                <div className="text-destructive">3,420 tokens</div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Impact Assessment Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6 border-l-4 border-l-destructive">
          <div className="flex items-start justify-between mb-2">
            <Shield className="w-8 h-8 text-destructive" />
            <Badge variant="outline" className="text-xs">Banks</Badge>
          </div>
          <div className="text-3xl mb-1">47</div>
          <div className="text-sm text-muted-foreground">Affected Banks</div>
        </Card>

        <Card className="p-6 border-l-4 border-l-red-500">
          <div className="flex items-start justify-between mb-2">
            <DollarSign className="w-8 h-8 text-red-600" />
            <Badge variant="destructive" className="text-xs">Lost</Badge>
          </div>
          <div className="text-3xl mb-1">$1.2M</div>
          <div className="text-sm text-muted-foreground">Compromised Amount</div>
        </Card>

        <Card className="p-6 border-l-4 border-l-amber-500">
          <div className="flex items-start justify-between mb-2">
            <AlertTriangle className="w-8 h-8 text-amber-600" />
            <Badge className="text-xs bg-amber-100 text-amber-900 border-amber-300">At Risk</Badge>
          </div>
          <div className="text-3xl mb-1">$8.4M</div>
          <div className="text-sm text-muted-foreground">At-Risk Amount</div>
        </Card>

        <Card className="p-6 border-l-4 border-l-primary">
          <div className="flex items-start justify-between mb-2">
            <Users className="w-8 h-8 text-primary" />
            <Badge variant="outline" className="text-xs">Customers</Badge>
          </div>
          <div className="text-3xl mb-1">3,420</div>
          <div className="text-sm text-muted-foreground">Customer Impact</div>
        </Card>
      </div>

      {/* Statistical Anomalies and Timeline - Top Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Statistical Anomalies */}
        <Card>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-6">
                <Activity className="w-5 h-5 text-primary" />
                <h3>Statistical Anomalies Detected</h3>
              </div>

              <div className="space-y-6">
                {/* Auth Success Rate */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="font-medium">Authorization Success Rate</div>
                      <div className="text-sm text-muted-foreground">Normal vs Compromised</div>
                    </div>
                    <Badge variant="destructive" className="text-sm">↓ 52%</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 border border-border rounded-lg bg-green-50">
                      <div className="text-xs text-muted-foreground mb-2">Normal Behavior</div>
                      <div className="flex items-center gap-3">
                        <Progress value={94} className="h-2 flex-1" />
                        <span className="text-sm">94%</span>
                      </div>
                    </div>
                    <div className="p-4 border border-destructive/30 rounded-lg bg-destructive/5">
                      <div className="text-xs text-destructive mb-2">Compromised</div>
                      <div className="flex items-center gap-3">
                        <Progress value={42} className="h-2 flex-1" />
                        <span className="text-sm">42%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Geographic Spread */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="font-medium">Geographic Spread</div>
                      <div className="text-sm text-muted-foreground">Transaction locations</div>
                    </div>
                    <Badge variant="destructive" className="text-sm">+840%</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 border border-border rounded-lg bg-green-50">
                      <div className="text-xs text-muted-foreground mb-2">Normal Pattern</div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-green-600" />
                        <span className="text-2xl">5</span>
                        <span className="text-sm text-muted-foreground">states</span>
                      </div>
                    </div>
                    <div className="p-4 border border-destructive/30 rounded-lg bg-destructive/5">
                      <div className="text-xs text-destructive mb-2">Compromised</div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-destructive" />
                        <span className="text-2xl">47</span>
                        <span className="text-sm text-muted-foreground">states</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Average Transaction */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="font-medium">Average Transaction Amount</div>
                      <div className="text-sm text-muted-foreground">Per transaction value</div>
                    </div>
                    <Badge variant="destructive" className="text-sm">+630%</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 border border-border rounded-lg bg-green-50">
                      <div className="text-xs text-muted-foreground mb-2">Normal Spending</div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-green-600" />
                        <span className="text-2xl">$67</span>
                      </div>
                    </div>
                    <div className="p-4 border border-destructive/30 rounded-lg bg-destructive/5">
                      <div className="text-xs text-destructive mb-2">Compromised</div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-destructive" />
                        <span className="text-2xl">$489</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Time Distribution */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="font-medium">Transaction Time Distribution</div>
                      <div className="text-sm text-muted-foreground">Temporal pattern analysis</div>
                    </div>
                    <Badge variant="destructive" className="text-sm">Anomalous</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 border border-border rounded-lg bg-green-50">
                      <div className="text-xs text-muted-foreground mb-2">Normal Pattern</div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-green-600" />
                        <span className="text-sm">Bell curve distribution</span>
                      </div>
                    </div>
                    <div className="p-4 border border-destructive/30 rounded-lg bg-destructive/5">
                      <div className="text-xs text-destructive mb-2">Compromised</div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-destructive" />
                        <span className="text-sm">Random / No pattern</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

        {/* Breach Timeline */}
        <Card>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-6">
                <Clock className="w-5 h-5 text-primary" />
                <h3>Compromise Timeline (LLM Reconstructed)</h3>
              </div>

              <div className="space-y-4">
                {timelineEvents.map((event, index) => (
                  <div key={index} className="relative">
                    {/* Connector line */}
                    {index < timelineEvents.length - 1 && (
                      <div 
                        className="absolute left-6 top-12 w-0.5 h-full bg-border"
                        style={{ height: "calc(100% + 1rem)" }}
                      />
                    )}
                    
                    <div className="flex items-start gap-4">
                      {/* Timeline dot */}
                      <div 
                        className={`
                          flex items-center justify-center w-12 h-12 rounded-full flex-shrink-0 z-10
                          ${event.severity === "critical" 
                            ? "bg-destructive text-destructive-foreground" 
                            : "bg-amber-500 text-white"
                          }
                        `}
                      >
                        {event.severity === "critical" ? (
                          <AlertTriangle className="w-5 h-5" />
                        ) : (
                          <FileWarning className="w-5 h-5" />
                        )}
                      </div>

                      {/* Event content */}
                      <div className="flex-1 pb-8">
                        <div className="p-4 border border-border rounded-lg bg-card hover:bg-accent/50 transition-colors">
                          <div className="flex items-center justify-between mb-2">
                            <div className="font-mono text-sm text-muted-foreground">{event.time}</div>
                            <Badge 
                              variant={event.severity === "critical" ? "destructive" : "secondary"}
                              className="text-xs"
                            >
                              {event.severity}
                            </Badge>
                          </div>
                          <div className="font-medium mb-1">{event.event}</div>
                          <div className="text-sm text-muted-foreground">{event.description}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
      </div>

      {/* LLM Discovery and Actions - Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LLM Linguistic Discovery */}
        <Card className="border-2 border-destructive/30">
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-destructive" />
                <h3 className="text-destructive">LLM Linguistic Discovery</h3>
              </div>

              <div className="bg-destructive/10 rounded-lg p-4 mb-4">
                <div className="flex items-start gap-3 mb-3">
                  <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-destructive mb-2">
                      Merchant Impersonation Detected
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      The LLM has detected that all compromised transactions contain subtle typos in
                      merchant descriptors:
                    </p>
                  </div>
                </div>
              </div>

              {/* Legitimate Descriptor */}
              <div className="mb-3">
                <div className="text-xs text-muted-foreground mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-3 h-3 text-green-600" />
                  Legitimate Descriptor
                </div>
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="font-mono text-sm">OnlineRetailer-X</div>
                </div>
              </div>

              {/* Fraudulent Descriptor */}
              <div className="mb-4">
                <div className="text-xs text-destructive mb-2 flex items-center gap-2">
                  <XCircle className="w-3 h-3" />
                  Fraudulent Descriptor
                </div>
                <div className="p-3 bg-destructive/10 border-2 border-destructive rounded-lg">
                  <div className="font-mono text-sm mb-2">
                    OnlineRetai<span className="bg-destructive text-destructive-foreground px-1.5 py-0.5 rounded mx-0.5">I</span>er-X
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Capital <span className="font-mono bg-muted px-1 rounded">I</span> instead of lowercase <span className="font-mono bg-muted px-1 rounded">l</span>
                  </div>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <FileWarning className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-amber-900 leading-relaxed">
                    This indicates a sophisticated merchant impersonation attack using visually
                    similar characters to bypass detection systems.
                  </p>
                </div>
              </div>
            </div>
          </Card>

        {/* Right Column - Impact Summary and Actions */}
        <div className="space-y-6">
          {/* Key Metrics Summary */}
          <Card>
            <div className="p-6">
              <h3 className="mb-4">Breach Impact Summary</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Affected Banks</span>
                    <span className="font-medium">47</span>
                  </div>
                  <Progress value={94} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Tokens Compromised</span>
                    <span className="font-medium">3,420</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Financial Impact</span>
                    <span className="font-medium text-destructive">$1.2M</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Breach Duration</span>
                    <span className="font-medium">48 hours</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>
              </div>
            </div>
          </Card>

          {/* Recommended Actions */}
          <Card className="border-2 border-primary/30">
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-primary" />
                <h3>Immediate Actions</h3>
              </div>
              <div className="space-y-2">
                <Button variant="destructive" className="w-full text-sm" size="sm">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Block All Tokens
                </Button>
                <Button variant="outline" className="w-full text-sm" size="sm">
                  <Users className="w-4 h-4 mr-2" />
                  Notify 47 Banks
                </Button>
                <Button variant="outline" className="w-full text-sm" size="sm">
                  <FileWarning className="w-4 h-4 mr-2" />
                  File SAR Report
                </Button>
                <Button variant="default" className="w-full text-sm" size="sm">
                  <Store className="w-4 h-4 mr-2" />
                  Create Case in Clari5
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Action Buttons Footer */}
      <Card className="p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button onClick={onBack} variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Analysis
            </Button>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline">
              Notify Affected Banks
            </Button>
            <Button variant="outline">
              Block Merchant Token Access
            </Button>
            <Button variant="destructive">
              Create Incident Report
            </Button>
            <Button variant="default">
              Create Case in Clari5
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
