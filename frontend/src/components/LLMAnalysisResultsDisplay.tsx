import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Progress } from "./ui/progress";
import { CaseManagementView } from "./CaseManagementView";
import { DeepTransactionAnalysis } from "./DeepTransactionAnalysis";
import { NetworkGraphAnalysis } from "./NetworkGraphAnalysis";
import { MerchantBreachInvestigation } from "./MerchantBreachInvestigation";
import {
  Brain,
  ArrowLeft,
  AlertTriangle,
  TrendingUp,
  Network,
  MapPin,
  CheckCircle2,
  XCircle,
  Clock,
} from "lucide-react";

interface AnalysisConfig {
  selectedCount: number;
  analysisType: string;
  contextDepth: string;
}

interface LLMAnalysisResultsDisplayProps {
  config: AnalysisConfig;
  onBack: () => void;
}

export function LLMAnalysisResultsDisplay({ config, onBack }: LLMAnalysisResultsDisplayProps) {
  // Show case management view for batch-pattern analysis type
  if (config.analysisType === "batch-pattern") {
    return <CaseManagementView onBack={onBack} />;
  }

  // Show deep transaction analysis for individual analysis type
  if (config.analysisType === "individual") {
    return <DeepTransactionAnalysis onBack={onBack} />;
  }

  // Show network graph analysis for network-graph analysis type
  if (config.analysisType === "network-graph") {
    return <NetworkGraphAnalysis onBack={onBack} />;
  }

  // Show merchant breach investigation for merchant-breach analysis type
  if (config.analysisType === "merchant-breach") {
    return <MerchantBreachInvestigation onBack={onBack} />;
  }

  // Mock analysis results - in real app, this would come from LLM API
  const analysisResults = {
    overallRiskScore: 78,
    confidence: 92,
    fraudProbability: 34,
    patterns: [
      {
        type: "ASEAN Geographic Anomaly",
        severity: "high",
        description: "Multiple transactions detected from different ASEAN countries within a 2-hour window",
        affectedTransactions: 3,
      },
      {
        type: "Velocity Pattern",
        severity: "medium",
        description: "Transaction frequency 3x higher than customer baseline",
        affectedTransactions: 4,
      },
      {
        type: "Merchant Category Shift",
        severity: "low",
        description: "First-time transactions in cryptocurrency category",
        affectedTransactions: 2,
      },
    ],
    insights: [
      "Customer typically transacts in Singapore but recent activity shows Manila, Philippines and Jakarta, Indonesia locations",
      "Average transaction amount increased by 245% compared to 30-day baseline",
      "Device fingerprint mismatch detected on 2 out of 4 transactions",
      "Network token usage pattern differs from historical behavior",
      "Transaction timing shows unusual pattern with 3 purchases within 15-minute window",
      "IP addresses associated with high-risk ASEAN geographic regions detected",
    ],
    recommendations: [
      {
        action: "Immediate Review Required",
        priority: "high",
        description: "Flag transactions for manual review due to ASEAN geographic anomalies",
      },
      {
        action: "Contact Customer",
        priority: "medium",
        description: "Verify recent high-value cryptocurrency purchases",
      },
      {
        action: "Monitor Activity",
        priority: "low",
        description: "Set up enhanced monitoring for next 7 days",
      },
    ],
    networkGraph: {
      connectedEntities: 12,
      suspiciousLinks: 3,
      riskScore: 65,
    },
  };

  const getAnalysisTypeLabel = (type: string) => {
    const labels: { [key: string]: string } = {
      individual: "Individual Analysis",
      "batch-pattern": "Batch Pattern Analysis",
      "network-graph": "Network Graph Analysis",
      "merchant-breach": "Merchant Breach Investigation",
    };
    return labels[type] || type;
  };

  const getContextDepthLabel = (depth: string) => {
    const labels: { [key: string]: string } = {
      quick: "Quick Scan",
      standard: "Standard Analysis",
      deep: "Deep Investigation",
    };
    return labels[depth] || depth;
  };

  return (
    <ScrollArea className="h-[calc(100vh-300px)]">
      <div className="space-y-6">
        {/* Header with Back Button */}
        <Card className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" onClick={onBack}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-primary" />
                <h2>LLM Analysis Results</h2>
              </div>
              <p className="text-muted-foreground mt-1">
                {getAnalysisTypeLabel(config.analysisType)} • {config.selectedCount}{" "}
                transactions • {getContextDepthLabel(config.contextDepth)}
              </p>
            </div>
          </div>
          <Badge variant="outline" className="text-sm">
            Analysis Complete
          </Badge>
        </div>
      </Card>

      {/* Overall Risk Score */}
      <Card className="p-6">
        <h3 className="mb-4">Overall Risk Assessment</h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-muted-foreground">Risk Score</span>
              <span className="text-destructive">{analysisResults.overallRiskScore}/100</span>
            </div>
            <Progress value={analysisResults.overallRiskScore} className="h-2" />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-muted-foreground">Confidence</span>
              <span className="text-green-600">{analysisResults.confidence}%</span>
            </div>
            <Progress value={analysisResults.confidence} className="h-2" />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-muted-foreground">Fraud Probability</span>
              <span className="text-amber-600">{analysisResults.fraudProbability}%</span>
            </div>
            <Progress value={analysisResults.fraudProbability} className="h-2" />
          </div>
        </div>
      </Card>

      {/* Network Analysis */}
      {config.analysisType === "network-graph" && (
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Network className="w-5 h-5 text-primary" />
            <h3>Network Analysis</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Connected Entities</span>
              <span>{analysisResults.networkGraph.connectedEntities}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Suspicious Links</span>
              <span className="text-destructive">
                {analysisResults.networkGraph.suspiciousLinks}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Network Risk</span>
              <span>{analysisResults.networkGraph.riskScore}/100</span>
            </div>
          </div>
        </Card>
      )}

      {/* Detected Patterns */}
      <Card className="p-6">
        <h3 className="mb-4">Detected Patterns</h3>
        <div className="space-y-4">
          {analysisResults.patterns.map((pattern, index) => (
            <div
              key={index}
              className="p-4 border border-border rounded-md hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <div className="flex items-center gap-2">
                  {pattern.severity === "high" ? (
                    <XCircle className="w-5 h-5 text-destructive" />
                  ) : pattern.severity === "medium" ? (
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                  ) : (
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                  )}
                  <h4>{pattern.type}</h4>
                </div>
                <Badge
                  variant={
                    pattern.severity === "high"
                      ? "destructive"
                      : pattern.severity === "medium"
                      ? "secondary"
                      : "outline"
                  }
                >
                  {pattern.severity}
                </Badge>
              </div>
              <p className="text-muted-foreground mb-2">{pattern.description}</p>
              <p className="text-sm">
                Affects {pattern.affectedTransactions} transaction
                {pattern.affectedTransactions !== 1 ? "s" : ""}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Key Insights */}
      <Card className="p-6">
        <h3 className="mb-4">Key Insights</h3>
        <ScrollArea className="h-[300px]">
          <div className="space-y-3 pr-4">
            {analysisResults.insights.map((insight, index) => (
              <div
                key={index}
                className="p-3 bg-muted/50 rounded-md border border-border"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {index % 2 === 0 ? (
                      <MapPin className="w-4 h-4 text-primary" />
                    ) : (
                      <TrendingUp className="w-4 h-4 text-primary" />
                    )}
                  </div>
                  <p className="flex-1">{insight}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </Card>

      {/* Recommendations */}
      <Card className="p-6">
        <h3 className="mb-4">Recommendations</h3>
        <div className="space-y-3">
          {analysisResults.recommendations.map((rec, index) => (
            <div
              key={index}
              className={`p-3 rounded-md border ${
                rec.priority === "high"
                  ? "bg-destructive/10 border-destructive/20"
                  : rec.priority === "medium"
                  ? "bg-amber-500/10 border-amber-500/20"
                  : "bg-blue-500/10 border-blue-500/20"
              }`}
            >
              <div className="flex items-start gap-2">
                {rec.priority === "high" ? (
                  <AlertTriangle className="w-4 h-4 text-destructive mt-0.5" />
                ) : rec.priority === "medium" ? (
                  <Clock className="w-4 h-4 text-amber-600 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5" />
                )}
                <div className="flex-1">
                  <p className="font-medium">{rec.action}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {rec.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
      </div>
    </ScrollArea>
  );
}
