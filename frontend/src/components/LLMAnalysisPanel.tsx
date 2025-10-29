import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Checkbox } from "./ui/checkbox";
import { Brain, Rocket, ChevronDown, ChevronUp } from "lucide-react";

interface LLMAnalysisPanelProps {
  selectedCount: number;
  onRunAnalysis?: (config: {
    analysisType: string;
    contextDepth: string;
    includeOptions: {
      customerHistory: boolean;
      deviceFingerprints: boolean;
      relatedTokens: boolean;
      merchantRiskProfile: boolean;
      geographicPatterns: boolean;
    };
  }) => void;
  viewOnly?: boolean;
  initialConfig?: {
    analysisType: string;
    contextDepth: string;
    includeOptions: {
      customerHistory: boolean;
      deviceFingerprints: boolean;
      relatedTokens: boolean;
      merchantRiskProfile: boolean;
      geographicPatterns: boolean;
    };
  };
}

export function LLMAnalysisPanel({ 
  selectedCount, 
  onRunAnalysis, 
  viewOnly = false,
  initialConfig 
}: LLMAnalysisPanelProps) {
  const [analysisType, setAnalysisType] = useState(
    initialConfig?.analysisType || "batch-pattern"
  );
  const [contextDepth, setContextDepth] = useState(
    initialConfig?.contextDepth || "standard"
  );
  const [includeOptions, setIncludeOptions] = useState(
    initialConfig?.includeOptions || {
      customerHistory: true,
      deviceFingerprints: true,
      relatedTokens: true,
      merchantRiskProfile: true,
      geographicPatterns: true,
    }
  );

  // Collapse states
  const [isAnalysisTypeExpanded, setIsAnalysisTypeExpanded] = useState(true);
  const [isContextDepthExpanded, setIsContextDepthExpanded] = useState(true);
  const [isDataPointsExpanded, setIsDataPointsExpanded] = useState(true);

  const handleIncludeOptionChange = (
    key: keyof typeof includeOptions
  ) => {
    setIncludeOptions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleRunAnalysis = () => {
    const config = {
      analysisType,
      contextDepth,
      includeOptions,
    };
    
    console.log("Running LLM Analysis:", {
      selectedCount,
      ...config,
    });
    
    if (onRunAnalysis) {
      onRunAnalysis(config);
    }
  };

  const CollapsibleSection = ({ 
    title, 
    description, 
    isExpanded, 
    onToggle, 
    children 
  }: {
    title: string;
    description: string;
    isExpanded: boolean;
    onToggle: () => void;
    children: React.ReactNode;
  }) => (
    <div className="space-y-3">
      <div 
        className="flex items-center justify-between cursor-pointer p-2 hover:bg-accent/50 rounded-md transition-colors"
        onClick={onToggle}
      >
        <div className="flex-1">
          <Label className="text-base cursor-pointer">{title}</Label> {/* Changed from text-sm font-medium to text-base font-semibold */}
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
        {isExpanded ? (
          <ChevronUp className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        )}
      </div>
      {isExpanded && (
        <div className="pl-2 pb-2">
          {children}
        </div>
      )}
    </div>
  );

  return (
    <div className="w-full space-y-5">
      {/* Selected Count */}
      {!viewOnly && (
        <div className="p-3 bg-primary/10 rounded-md border border-primary/20 text-center">
          <p className="text-primary">
            Selected: <span className="font-semibold text-lg">{selectedCount}</span>
          </p>
        </div>
      )}

      {/* Analysis Type */}
      <CollapsibleSection
        title="Analysis Type"
        description="Choose the type of AI analysis"
        isExpanded={isAnalysisTypeExpanded}
        onToggle={() => setIsAnalysisTypeExpanded(!isAnalysisTypeExpanded)}
      >
        <RadioGroup 
          value={analysisType} 
          onValueChange={setAnalysisType}
          disabled={viewOnly}
          className="grid grid-cols-1 gap-3"
        >
          <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
            <RadioGroupItem value="individual" id="individual" />
            <Label htmlFor="individual" className="cursor-pointer flex-1">
              <div className="text-sm font-medium">Individual Analysis</div>
              <div className="text-xs text-muted-foreground">Analyze each transaction separately</div>
            </Label>
          </div>
          <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
            <RadioGroupItem value="batch-pattern" id="batch-pattern" />
            <Label htmlFor="batch-pattern" className="cursor-pointer flex-1">
              <div className="text-sm font-medium">Batch Pattern Analysis</div>
              <div className="text-xs text-muted-foreground">Identify patterns across selected transactions</div>
            </Label>
          </div>
          <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
            <RadioGroupItem value="network-graph" id="network-graph" />
            <Label htmlFor="network-graph" className="cursor-pointer flex-1">
              <div className="text-sm font-medium">Network Graph Analysis</div>
              <div className="text-xs text-muted-foreground">Visualize connections between entities</div>
            </Label>
          </div>
          <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
            <RadioGroupItem value="merchant-breach" id="merchant-breach" />
            <Label htmlFor="merchant-breach" className="cursor-pointer flex-1">
              <div className="text-sm font-medium">Merchant Breach Investigation</div>
              <div className="text-xs text-muted-foreground">Analyze merchant-side token compromise</div>
            </Label>
          </div>
        </RadioGroup>
      </CollapsibleSection>

      {/* Context Depth */}
      <CollapsibleSection
        title="Context Depth"
        description="Select analysis depth"
        isExpanded={isContextDepthExpanded}
        onToggle={() => setIsContextDepthExpanded(!isContextDepthExpanded)}
      >
        <RadioGroup 
          value={contextDepth} 
          onValueChange={setContextDepth}
          disabled={viewOnly}
          className="grid grid-cols-1 gap-3"
        >
          <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
            <RadioGroupItem value="quick" id="quick" />
            <Label htmlFor="quick" className="cursor-pointer flex-1">
              <div className="text-sm font-medium">Quick Scan</div>
              <div className="text-xs text-muted-foreground">Surface-level (~5 sec)</div>
            </Label>
          </div>
          <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
            <RadioGroupItem value="standard" id="standard" />
            <Label htmlFor="standard" className="cursor-pointer flex-1">
              <div className="text-sm font-medium">Standard Analysis</div>
              <div className="text-xs text-muted-foreground">Comprehensive (~30 sec)</div>
            </Label>
          </div>
          <div className="flex items-center space-x-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
            <RadioGroupItem value="deep" id="deep" />
            <Label htmlFor="deep" className="cursor-pointer flex-1">
              <div className="text-sm font-medium">Deep Investigation</div>
              <div className="text-xs text-muted-foreground">In-depth forensic (~2 min)</div>
            </Label>
          </div>
        </RadioGroup>
      </CollapsibleSection>

      {/* Include in Analysis */}
      <CollapsibleSection
        title="Data Points to Include"
        description="Select data sources"
        isExpanded={isDataPointsExpanded}
        onToggle={() => setIsDataPointsExpanded(!isDataPointsExpanded)}
      >
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
            <Checkbox
              id="customer-history"
              checked={includeOptions.customerHistory}
              onCheckedChange={() =>
                handleIncludeOptionChange("customerHistory")
              }
              disabled={viewOnly}
            />
            <Label htmlFor="customer-history" className="cursor-pointer flex-1">
              <div className="text-sm font-medium">Customer History</div>
              <div className="text-xs text-muted-foreground">Past transactions & patterns</div>
            </Label>
          </div>
          <div className="flex items-center gap-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
            <Checkbox
              id="device-fingerprints"
              checked={includeOptions.deviceFingerprints}
              onCheckedChange={() =>
                handleIncludeOptionChange("deviceFingerprints")
              }
              disabled={viewOnly}
            />
            <Label htmlFor="device-fingerprints" className="cursor-pointer flex-1">
              <div className="text-sm font-medium">Device Fingerprints</div>
              <div className="text-xs text-muted-foreground">Device IDs & browser data</div>
            </Label>
          </div>
          <div className="flex items-center gap-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
            <Checkbox
              id="related-tokens"
              checked={includeOptions.relatedTokens}
              onCheckedChange={() =>
                handleIncludeOptionChange("relatedTokens")
              }
              disabled={viewOnly}
            />
            <Label htmlFor="related-tokens" className="cursor-pointer flex-1">
              <div className="text-sm font-medium">Related Tokens</div>
              <div className="text-xs text-muted-foreground">Associated payment tokens</div>
            </Label>
          </div>
          <div className="flex items-center gap-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
            <Checkbox
              id="merchant-risk"
              checked={includeOptions.merchantRiskProfile}
              onCheckedChange={() =>
                handleIncludeOptionChange("merchantRiskProfile")
              }
              disabled={viewOnly}
            />
            <Label htmlFor="merchant-risk" className="cursor-pointer flex-1">
              <div className="text-sm font-medium">Merchant Risk Profile</div>
              <div className="text-xs text-muted-foreground">Merchant reputation & history</div>
            </Label>
          </div>
          <div className="flex items-center gap-3 p-3 border border-border rounded-md hover:bg-accent/50 transition-colors">
            <Checkbox
              id="geographic-patterns"
              checked={includeOptions.geographicPatterns}
              onCheckedChange={() =>
                handleIncludeOptionChange("geographicPatterns")
              }
              disabled={viewOnly}
            />
            <Label htmlFor="geographic-patterns" className="cursor-pointer flex-1">
              <div className="text-sm font-medium">ASEAN Geographic Patterns</div>
              <div className="text-xs text-muted-foreground">Location & travel patterns</div>
            </Label>
          </div>
        </div>
      </CollapsibleSection>

      {/* Quick Actions */}
      {!viewOnly && (
        <div className="flex gap-2 text-xs pt-2">
          <button
            onClick={() => {
              setIsAnalysisTypeExpanded(true);
              setIsContextDepthExpanded(true);
              setIsDataPointsExpanded(true);
            }}
            className="text-primary hover:underline"
          >
            Expand All
          </button>
          <span className="text-muted-foreground">•</span>
          <button
            onClick={() => {
              setIsAnalysisTypeExpanded(false);
              setIsContextDepthExpanded(false);
              setIsDataPointsExpanded(false);
            }}
            className="text-primary hover:underline"
          >
            Collapse All
          </button>
        </div>
      )}

      {/* Run Analysis Button */}
      {!viewOnly && (
        <div className="pt-4 border-t border-border mt-6">
          <Button
            onClick={handleRunAnalysis}
            className="w-full h-10"
            disabled={selectedCount === 0}
          >
            <Rocket className="w-4 h-4 mr-2" />
            Run LLM Analysis
          </Button>
          {selectedCount === 0 && (
            <div className="mt-3 p-2 bg-amber-50 border border-amber-200 rounded-md">
              <p className="text-xs text-amber-800 text-center">
                ⚠️ Please select transactions to run analysis
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
