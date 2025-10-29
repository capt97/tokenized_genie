import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Separator } from "./ui/separator";
import {
  ArrowLeft,
  Network,
  AlertTriangle,
  TrendingUp,
  Zap,
  Eye,
  Activity,
  Target,
  Smartphone,
  Globe,
  Store,
  CreditCard,
  User,
  MapPin,
  DollarSign,
  Minimize2,
  Maximize2,
} from "lucide-react";

interface NetworkGraphAnalysisProps {
  onBack: () => void;
}

type EntityType = "customer" | "device" | "ip" | "merchant" | "token";

interface NetworkNode {
  id: string;
  label: string;
  type: EntityType;
  risk: number;
  connections: string[];
  position: { x: number; y: number };
  metadata?: {
    location?: string;
    amount?: number;
    count?: number;
    deviceType?: string;
    merchantCategory?: string;
    tokenType?: string;
  };
}

export function NetworkGraphAnalysis({ onBack }: NetworkGraphAnalysisProps) {
  const [selectedNode, setSelectedNode] = useState<string | null>("customer1");
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(["customer1"]));

  // Mock network data with positions for graph layout
  const allNodes: Record<string, NetworkNode> = {
    // Customer - Center
    customer1: {
      id: "customer1",
      label: "CUST-48291",
      type: "customer",
      risk: 88,
      connections: ["device1", "device2", "token1", "token2", "token3", "token4"],
      position: { x: 50, y: 50 },
    },
    
    // Devices - Left side
    device1: {
      id: "device1",
      label: "iPhone 14 Pro",
      type: "device",
      risk: 92,
      connections: ["customer1", "ip1", "ip2", "token1", "token2"],
      metadata: { deviceType: "Mobile", count: 4 },
      position: { x: 20, y: 30 },
    },
    device2: {
      id: "device2",
      label: "MacBook Pro",
      type: "device",
      risk: 45,
      connections: ["customer1", "ip3", "token3"],
      metadata: { deviceType: "Desktop", count: 2 },
      position: { x: 20, y: 70 },
    },
    
    // IP Addresses - Top
    ip1: {
      id: "ip1",
      label: "198.51.100.42",
      type: "ip",
      risk: 87,
      connections: ["device1", "merchant1", "merchant2"],
      metadata: { location: "New York, NY", count: 5 },
      position: { x: 35, y: 10 },
    },
    ip2: {
      id: "ip2",
      label: "203.0.113.89",
      type: "ip",
      risk: 89,
      connections: ["device1", "merchant3"],
      metadata: { location: "Austin, TX", count: 3 },
      position: { x: 50, y: 15 },
    },
    ip3: {
      id: "ip3",
      label: "192.0.2.156",
      type: "ip",
      risk: 42,
      connections: ["device2", "merchant4"],
      metadata: { location: "Singapore", count: 2 },
      position: { x: 65, y: 10 },
    },
    
    // Merchants - Top right
    merchant1: {
      id: "merchant1",
      label: "ElectronicsNYC",
      type: "merchant",
      risk: 85,
      connections: ["ip1", "token1"],
      metadata: { merchantCategory: "Electronics", amount: 2499 },
      position: { x: 75, y: 25 },
    },
    merchant2: {
      id: "merchant2",
      label: "GiftCardHub",
      type: "merchant",
      risk: 90,
      connections: ["ip1", "token2"],
      metadata: { merchantCategory: "Gift Cards", amount: 999 },
      position: { x: 85, y: 35 },
    },
    merchant3: {
      id: "merchant3",
      label: "CryptoExchange",
      type: "merchant",
      risk: 92,
      connections: ["ip2", "token4"],
      metadata: { merchantCategory: "Cryptocurrency", amount: 3200 },
      position: { x: 85, y: 50 },
    },
    merchant4: {
      id: "merchant4",
      label: "TechStore",
      type: "merchant",
      risk: 40,
      connections: ["ip3", "token3"],
      metadata: { merchantCategory: "Electronics", amount: 1850 },
      position: { x: 85, y: 65 },
    },
    
    // Tokens - Right side
    token1: {
      id: "token1",
      label: "TKN***4821",
      type: "token",
      risk: 92,
      connections: ["customer1", "device1", "merchant1"],
      metadata: { tokenType: "Apple Pay", amount: 2499, location: "NYC" },
      position: { x: 70, y: 40 },
    },
    token2: {
      id: "token2",
      label: "TKN***3901",
      type: "token",
      risk: 87,
      connections: ["customer1", "device1", "merchant2"],
      metadata: { tokenType: "Google Pay", amount: 999, location: "NYC" },
      position: { x: 70, y: 55 },
    },
    token3: {
      id: "token3",
      label: "TKN***7739",
      type: "token",
      risk: 48,
      connections: ["customer1", "device2", "merchant4"],
      metadata: { tokenType: "Network Token", amount: 1850, location: "Singapore" },
      position: { x: 70, y: 70 },
    },
    token4: {
      id: "token4",
      label: "TKN***2156",
      type: "token",
      risk: 89,
      connections: ["customer1", "merchant3"],
      metadata: { tokenType: "Merchant Token", amount: 3200, location: "Austin" },
      position: { x: 70, y: 85 },
    },
  };

  const handleNodeClick = (nodeId: string) => {
    setSelectedNode(nodeId);
    setExpandedNodes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(nodeId)) {
        newSet.delete(nodeId);
      } else {
        newSet.add(nodeId);
      }
      return newSet;
    });
  };

  const getVisibleNodes = (): NetworkNode[] => {
    const visible = new Set<string>();
    expandedNodes.forEach(nodeId => {
      visible.add(nodeId);
      const node = allNodes[nodeId];
      if (node) {
        node.connections.forEach(connId => {
          if (allNodes[connId]) {
            visible.add(connId);
          }
        });
      }
    });
    return Array.from(visible).map(id => allNodes[id]).filter(Boolean);
  };

  const getVisibleEdges = (): Array<{ from: string; to: string; risk: number }> => {
    const edges: Array<{ from: string; to: string; risk: number }> = [];
    const visibleNodeIds = new Set(visibleNodes.map(n => n.id));
    
    visibleNodes.forEach(node => {
      node.connections.forEach(connId => {
        if (visibleNodeIds.has(connId) && allNodes[connId]) {
          // Only add edge once (avoid duplicates)
          if (node.id < connId) {
            const avgRisk = Math.max(node.risk, allNodes[connId].risk);
            edges.push({ from: node.id, to: connId, risk: avgRisk });
          }
        }
      });
    });
    
    return edges;
  };

  const getEntityIcon = (type: EntityType) => {
    switch (type) {
      case "customer": return User;
      case "device": return Smartphone;
      case "ip": return Globe;
      case "merchant": return Store;
      case "token": return CreditCard;
    }
  };

  const getEntityColor = (risk: number) => {
    if (risk >= 85) return { bg: "#fee2e2", border: "#ef4444", text: "#991b1b" };
    if (risk >= 70) return { bg: "#fed7aa", border: "#f97316", text: "#9a3412" };
    if (risk >= 50) return { bg: "#fef3c7", border: "#eab308", text: "#854d0e" };
    return { bg: "#dcfce7", border: "#22c55e", text: "#166534" };
  };

  const getEdgeColor = (risk: number) => {
    if (risk >= 85) return "#ef4444";
    if (risk >= 70) return "#f97316";
    if (risk >= 50) return "#eab308";
    return "#22c55e";
  };

  const visibleNodes = getVisibleNodes();
  const visibleEdges = getVisibleEdges();
  const selectedNodeData = selectedNode ? allNodes[selectedNode] : null;

  const entityTypeCounts = {
    customer: Object.values(allNodes).filter(n => n.type === "customer").length,
    device: Object.values(allNodes).filter(n => n.type === "device").length,
    ip: Object.values(allNodes).filter(n => n.type === "ip").length,
    merchant: Object.values(allNodes).filter(n => n.type === "merchant").length,
    token: Object.values(allNodes).filter(n => n.type === "token").length,
  };

  const patterns = [
    {
      pattern: "Token Rotation",
      occurrence: "Every 4 min",
      riskLevel: "high",
      description: "Switching between payment tokens in rapid succession",
    },
    {
      pattern: "Amount Layering",
      occurrence: "$499 increments",
      riskLevel: "high",
      description: "Structuring transactions to avoid detection thresholds",
    },
    {
      pattern: "Merchant Diving",
      occurrence: "Sequential",
      riskLevel: "medium",
      description: "Testing multiple merchants in sequence",
    },
  ];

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
                <Network className="w-6 h-6 text-primary" />
                <h1>Interactive Entity Network Graph</h1>
              </div>
              <p className="text-muted-foreground">
                Click on any entity to explore its connections • {visibleNodes.length} of {Object.keys(allNodes).length} entities visible
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground mb-1">Network Risk Score</div>
              <Badge variant="destructive" className="text-xl px-4 py-2">
                88
              </Badge>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Column - Controls & Details */}
        <div className="lg:col-span-1 space-y-6">
          {/* Entity Type Legend */}
          <Card>
            <div className="p-6">
              <h3 className="mb-4 flex items-center gap-2">
                <Network className="w-5 h-5 text-primary" />
                Entity Types
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 border border-border rounded-lg">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    <span className="text-sm">Customers</span>
                  </div>
                  <Badge variant="outline" className="text-xs">{entityTypeCounts.customer}</Badge>
                </div>
                <div className="flex items-center justify-between p-2 border border-border rounded-lg">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-primary" />
                    <span className="text-sm">Devices</span>
                  </div>
                  <Badge variant="outline" className="text-xs">{entityTypeCounts.device}</Badge>
                </div>
                <div className="flex items-center justify-between p-2 border border-border rounded-lg">
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-primary" />
                    <span className="text-sm">IP Addresses</span>
                  </div>
                  <Badge variant="outline" className="text-xs">{entityTypeCounts.ip}</Badge>
                </div>
                <div className="flex items-center justify-between p-2 border border-border rounded-lg">
                  <div className="flex items-center gap-2">
                    <Store className="w-4 h-4 text-primary" />
                    <span className="text-sm">Merchants</span>
                  </div>
                  <Badge variant="outline" className="text-xs">{entityTypeCounts.merchant}</Badge>
                </div>
                <div className="flex items-center justify-between p-2 border border-border rounded-lg">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-primary" />
                    <span className="text-sm">Tokens</span>
                  </div>
                  <Badge variant="outline" className="text-xs">{entityTypeCounts.token}</Badge>
                </div>
              </div>
            </div>
          </Card>

          {/* Selected Node Details */}
          {selectedNodeData && (
            <Card>
              <div className="p-6">
                <h3 className="mb-4">Selected Entity</h3>
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Type</div>
                    <Badge variant="outline" className="capitalize">
                      {selectedNodeData.type}
                    </Badge>
                  </div>
                  <Separator />
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">ID</div>
                    <div className="font-mono text-sm">{selectedNodeData.label}</div>
                  </div>
                  <Separator />
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Risk Score</div>
                    <div className="flex items-center gap-2">
                      <Progress value={selectedNodeData.risk} className="h-2 flex-1" />
                      <span className="text-sm font-medium">{selectedNodeData.risk}%</span>
                    </div>
                  </div>
                  <Separator />
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Connections</div>
                    <div className="text-sm">{selectedNodeData.connections.length} entities</div>
                  </div>
                  {selectedNodeData.metadata && (
                    <>
                      <Separator />
                      <div className="space-y-2">
                        {selectedNodeData.metadata.location && (
                          <div className="flex items-center gap-2 text-sm">
                            <MapPin className="w-3 h-3 text-muted-foreground" />
                            {selectedNodeData.metadata.location}
                          </div>
                        )}
                        {selectedNodeData.metadata.amount && (
                          <div className="flex items-center gap-2 text-sm">
                            <DollarSign className="w-3 h-3 text-muted-foreground" />
                            ${selectedNodeData.metadata.amount.toLocaleString()}
                          </div>
                        )}
                        {selectedNodeData.metadata.deviceType && (
                          <div className="text-sm">
                            <span className="text-muted-foreground">Type:</span> {selectedNodeData.metadata.deviceType}
                          </div>
                        )}
                        {selectedNodeData.metadata.merchantCategory && (
                          <div className="text-sm">
                            <span className="text-muted-foreground">Category:</span> {selectedNodeData.metadata.merchantCategory}
                          </div>
                        )}
                        {selectedNodeData.metadata.tokenType && (
                          <div className="text-sm">
                            <span className="text-muted-foreground">Token:</span> {selectedNodeData.metadata.tokenType}
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </Card>
          )}

          {/* Quick Actions */}
          <Card>
            <div className="p-6">
              <h3 className="mb-4">Actions</h3>
              <div className="space-y-2">
                <Button 
                  variant="outline" 
                  className="w-full text-xs" 
                  size="sm"
                  onClick={() => setExpandedNodes(new Set(Object.keys(allNodes)))}
                >
                  <Maximize2 className="w-3 h-3 mr-2" />
                  Expand All
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full text-xs" 
                  size="sm"
                  onClick={() => setExpandedNodes(new Set(["customer1"]))}
                >
                  <Minimize2 className="w-3 h-3 mr-2" />
                  Reset View
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Graph Area */}
        <div className="lg:col-span-3 space-y-6">
          {/* Interactive Network Graph */}
          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  <h3>Network Graph Visualization</h3>
                </div>
                <div className="text-sm text-muted-foreground">
                  Click nodes to expand/collapse • {visibleEdges.length} connections shown
                </div>
              </div>

              {/* Graph Container with SVG */}
              <div className="bg-muted/30 border-2 border-border rounded-lg p-4 relative" style={{ minHeight: "700px" }}>
                <svg 
                  viewBox="0 0 100 100" 
                  className="w-full h-full absolute top-0 left-0"
                  style={{ minHeight: "700px" }}
                >
                  {/* Draw edges/connections first (so they appear behind nodes) */}
                  {visibleEdges.map((edge, idx) => {
                    const fromNode = allNodes[edge.from];
                    const toNode = allNodes[edge.to];
                    if (!fromNode || !toNode) return null;

                    const edgeColor = getEdgeColor(edge.risk);
                    const isHighlighted = 
                      selectedNode === edge.from || 
                      selectedNode === edge.to;
                    
                    return (
                      <g key={`${edge.from}-${edge.to}-${idx}`}>
                        <line
                          x1={fromNode.position.x}
                          y1={fromNode.position.y}
                          x2={toNode.position.x}
                          y2={toNode.position.y}
                          stroke={edgeColor}
                          strokeWidth={isHighlighted ? "0.4" : "0.2"}
                          opacity={isHighlighted ? "0.8" : "0.4"}
                          strokeDasharray={edge.risk >= 85 ? "1,0.5" : "none"}
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Nodes positioned absolutely */}
                <div className="relative w-full h-full" style={{ minHeight: "700px" }}>
                  {visibleNodes.map((node) => {
                    const Icon = getEntityIcon(node.type);
                    const isExpanded = expandedNodes.has(node.id);
                    const isSelected = selectedNode === node.id;
                    const colors = getEntityColor(node.risk);
                    const connectedToSelected = selectedNodeData?.connections.includes(node.id) || node.connections.includes(selectedNode || "");
                    
                    return (
                      <div
                        key={node.id}
                        className="absolute"
                        style={{
                          left: `${node.position.x}%`,
                          top: `${node.position.y}%`,
                          transform: "translate(-50%, -50%)",
                        }}
                      >
                        <button
                          onClick={() => handleNodeClick(node.id)}
                          className={`
                            w-28 h-28 rounded-full p-4 cursor-pointer transition-all flex items-center justify-center
                            ${isSelected ? "scale-125 shadow-xl" : "hover:scale-110 shadow-md"}
                            ${connectedToSelected && !isSelected ? "ring-4 ring-primary/40" : ""}
                            relative border-3
                          `}
                          style={{
                            backgroundColor: colors.bg,
                            borderColor: colors.border,
                            color: colors.text,
                            borderWidth: isSelected ? "4px" : "2px",
                          }}
                        >
                          {/* Expansion indicator */}
                          {isExpanded && (
                            <div 
                              className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center text-xs shadow-md"
                              style={{
                                backgroundColor: "hsl(var(--primary))",
                                color: "hsl(var(--primary-foreground))",
                              }}
                            >
                              {node.connections.length}
                            </div>
                          )}
                          
                          <div className="text-center space-y-0.5">
                            <Icon className="w-6 h-6 mx-auto mb-1" />
                            <div className="text-xs capitalize leading-tight">{node.type}</div>
                            <div className="font-mono text-xs break-all leading-tight px-1">{node.label}</div>
                          </div>
                        </button>
                        
                        {/* Tooltip on hover */}
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 pointer-events-none opacity-0 hover:opacity-100 transition-opacity bg-card border border-border rounded-lg p-2 shadow-lg text-xs whitespace-nowrap z-50">
                          <div className="font-medium">{node.label}</div>
                          <div className="text-muted-foreground">Risk: {node.risk}%</div>
                          {node.metadata?.amount && (
                            <div className="text-muted-foreground">${node.metadata.amount.toLocaleString()}</div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Legend */}
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded border-4" style={{ borderColor: "hsl(var(--primary))" }} />
                  <span>Selected</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1 h-4 bg-red-500" />
                  <span>High Risk Connection</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1 h-4 bg-orange-500" />
                  <span>Medium Risk</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1 h-4 bg-green-500" />
                  <span>Low Risk</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                    4
                  </div>
                  <span>Connection count</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Cross-Pattern Analysis */}
          <Card>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-primary" />
                <h3>Cross-Entity Patterns Detected</h3>
              </div>

              <div className="border border-border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left p-3 border-b border-border">Pattern</th>
                      <th className="text-left p-3 border-b border-border">Occurrence</th>
                      <th className="text-left p-3 border-b border-border">Risk Level</th>
                    </tr>
                  </thead>
                  <tbody>
                    {patterns.map((pattern, index) => (
                      <tr
                        key={index}
                        className="border-b border-border last:border-0 hover:bg-accent/50 transition-colors"
                      >
                        <td className="p-3">
                          <div>
                            <div className="font-medium">{pattern.pattern}</div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {pattern.description}
                            </div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="font-mono text-sm">{pattern.occurrence}</div>
                        </td>
                        <td className="p-3">
                          <Badge
                            variant={
                              pattern.riskLevel === "high"
                                ? "destructive"
                                : pattern.riskLevel === "medium"
                                ? "secondary"
                                : "outline"
                            }
                          >
                            {pattern.riskLevel}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>

          {/* AI Prediction */}
          <Card>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-primary" />
                <h3>Network-Based Prediction</h3>
              </div>

              <div className="bg-primary/10 border-2 border-primary/30 rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground flex-shrink-0">
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-3">AI Fraud Prediction</h4>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Based on the entity network patterns, the LLM predicts the next fraudulent
                      transaction will likely occur <strong>within 5 minutes</strong> using a{" "}
                      <strong>subscription token</strong> at a <strong>digital marketplace</strong>{" "}
                      for approximately <strong>~$500</strong>.
                    </p>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-card border border-border rounded-lg">
                        <div className="text-xs text-muted-foreground mb-1">Predicted Entity</div>
                        <Badge variant="outline" className="text-xs">New Token</Badge>
                      </div>
                      <div className="p-3 bg-card border border-border rounded-lg">
                        <div className="text-xs text-muted-foreground mb-1">Connection Point</div>
                        <Badge variant="outline" className="text-xs">Device: iPhone 14 Pro</Badge>
                      </div>
                      <div className="p-3 bg-card border border-border rounded-lg">
                        <div className="text-xs text-muted-foreground mb-1">Predicted Amount</div>
                        <div className="text-sm font-medium">~$500</div>
                      </div>
                      <div className="p-3 bg-card border border-border rounded-lg">
                        <div className="text-xs text-muted-foreground mb-1">Time Window</div>
                        <Badge variant="destructive" className="text-xs">0-5 minutes</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
