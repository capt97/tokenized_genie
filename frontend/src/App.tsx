import { useState, useEffect } from "react";
import { FilterPanel } from "./components/FilterPanel";
import { TransactionTable } from "./components/TransactionTable";
import { LLMAnalysisPanel } from "./components/LLMAnalysisPanel";
import { LLMAnalysisResultsDisplay } from "./components/LLMAnalysisResultsDisplay";
import { EnhancedPerformanceDashboard } from "./components/EnhancedPerformanceDashboard";
import { CaseReplaySystem } from "./components/ui/CaseReplaySystem"; // Add this import
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { ScrollArea } from "./components/ui/scroll-area";
import logo from "./assets/6dfdb4c1a68d250267231b32de1f1a07e05b6acf.png";

interface Transaction {
  id: string;
  time: string;
  tokenNumber: string;
  tokenType: string;
  location: string;
  merchant: string;
  merchantCategory: string;
  amount: number;
  riskScore: number;
  priority: "high" | "medium" | "low";
}

interface FilterState {
  dateFrom: string;
  dateTo: string;
  includeToday: boolean;
  tokenTypes: {
    applePay: boolean;
    googlePay: boolean;
    networkToken: boolean;
    merchantToken: boolean;
    subscription: boolean;
    oneTime: boolean;
  };
  riskScore: number[];
  minAmount: string;
  maxAmount: string;
  merchantCategories: {
    ecommerce: boolean;
    digitalGoods: boolean;
    crypto: boolean;
    gaming: boolean;
    groceries: boolean;
    gasStations: boolean;
  };
}

const API_BASE_URL = "http://localhost:8080/api";

export default function App() {
  const [selectedTransactionIds, setSelectedTransactionIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("performance");
  const [allTransactions, setAllTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [analysisConfig, setAnalysisConfig] = useState<{
    selectedCount: number;
    analysisType: string;
    contextDepth: string;
    includeOptions: {
      customerHistory: boolean;
      deviceFingerprints: boolean;
      relatedTokens: boolean;
      merchantRiskProfile: boolean;
      geographicPatterns: boolean;
    };
  } | null>(null);

  // Fetch all transactions from API on component mount
  useEffect(() => {
    const fetchTransactions = async () => {
      setLoading(true);
      try {
        const response = await fetch(`${API_BASE_URL}/transactions`);
        const data = await response.json();
        setAllTransactions(data);
        setFilteredTransactions(data); // Initially show all
      } catch (error) {
        console.error("Error fetching transactions:", error);
        // Add fallback data for development
        const fallbackData: Transaction[] = [];
        setAllTransactions(fallbackData);
        setFilteredTransactions(fallbackData);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  // Filter transactions based on FilterPanel settings
  const handleFilterChange = (filters: FilterState) => {
    console.log("Filtering with:", filters);
    
    const filtered = allTransactions.filter((transaction) => {
      // Filter by token type
      const tokenTypeMatch = 
        (filters.tokenTypes.applePay && transaction.tokenType === "Apple Pay") ||
        (filters.tokenTypes.googlePay && transaction.tokenType === "Google Pay") ||
        (filters.tokenTypes.networkToken && transaction.tokenType === "Network Token") ||
        (filters.tokenTypes.merchantToken && transaction.tokenType === "Merchant Token") ||
        (filters.tokenTypes.subscription && transaction.tokenType === "Subscription");

      // Filter by merchant category
      const categoryMatch =
        (filters.merchantCategories.ecommerce && transaction.merchantCategory === "E-commerce") ||
        (filters.merchantCategories.digitalGoods && transaction.merchantCategory === "Digital Goods") ||
        (filters.merchantCategories.crypto && transaction.merchantCategory === "Crypto") ||
        (filters.merchantCategories.gaming && transaction.merchantCategory === "Gaming");

      // Filter by risk score
      const riskMatch = transaction.riskScore <= filters.riskScore[0];

      // Filter by amount
      const minAmount = parseFloat(filters.minAmount) || 0;
      const maxAmount = parseFloat(filters.maxAmount) || Infinity;
      const amountMatch = transaction.amount >= minAmount && transaction.amount <= maxAmount;

      return tokenTypeMatch && categoryMatch && riskMatch && amountMatch;
    });

    setFilteredTransactions(filtered);
  };

  const handleRunAnalysis = (config: {
    analysisType: string;
    contextDepth: string;
    includeOptions: {
      customerHistory: boolean;
      deviceFingerprints: boolean;
      relatedTokens: boolean;
      merchantRiskProfile: boolean;
      geographicPatterns: boolean;
    };
  }) => {
    setAnalysisConfig({
      selectedCount: selectedTransactionIds.length,
      ...config,
    });
    setActiveTab("results");
  };

  const handleBackToAnalysis = () => {
    setActiveTab("analysis");
  };

  return (
    <div className="min-h-screen bg-background p-8 xl:p-12 2xl:p-16" style={{ maxWidth: '2560px' }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-start justify-between gap-8 xl:gap-12 2xl:gap-16">
          <div>
            <h1 className="text-2xl xl:text-3xl 2xl:text-4xl">Clari5 Genie for Tokenized Payments Fraud Detection</h1>
            <p className="text-muted-foreground text-base xl:text-lg 2xl:text-xl">
              Filter and analyze tokenized payment transactions
            </p>
          </div>
          <img src={logo} alt="Clari5 - A Perfios Company" className="h-16 xl:h-20 2xl:h-24" />
        </div>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-6 xl:mb-8 2xl:mb-10">
            <TabsTrigger value="performance" className="text-sm xl:text-base 2xl:text-lg">Performance Dashboard</TabsTrigger>
            <TabsTrigger value="monitoring" className="text-sm xl:text-base 2xl:text-lg">Transaction Monitoring</TabsTrigger>
            <TabsTrigger value="analysis" className="text-sm xl:text-base 2xl:text-lg">LLM Analysis</TabsTrigger>
            <TabsTrigger value="results" disabled={!analysisConfig} className="text-sm xl:text-base 2xl:text-lg">
              Analysis Results
            </TabsTrigger>
            <TabsTrigger value="replay" className="text-sm xl:text-base 2xl:text-lg">Case Replay</TabsTrigger>
          </TabsList>

          <TabsContent value="performance">
            <EnhancedPerformanceDashboard />
          </TabsContent>

          <TabsContent value="monitoring">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-12 2xl:gap-16">
              <div className="lg:col-span-1">
                <FilterPanel onFilterChange={handleFilterChange} />
              </div>
              
              <div className="lg:col-span-2">
                <TransactionTable 
                  transactions={filteredTransactions}
                  selectedIds={selectedTransactionIds}
                  onSelectionChange={setSelectedTransactionIds}
                  loading={loading}
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="analysis">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-8 2xl:gap-12">
              <div className="lg:col-span-1">
                <div className="bg-card border border-border rounded-lg overflow-hidden sticky top-6">
                  <div className="bg-secondary/50 px-6 py-4 xl:px-8 xl:py-6 2xl:px-10 2xl:py-8 border-b border-border">
                    <h2 className="text-lg xl:text-xl 2xl:text-2xl">Configure AI Analysis</h2>
                    <p className="text-sm xl:text-base 2xl:text-lg text-muted-foreground mt-1">
                      Set analysis type & options
                    </p>
                  </div>
                  <ScrollArea className="h-[calc(100vh-16rem)]">
                    <div className="p-6 xl:p-8 2xl:p-10">
                      <LLMAnalysisPanel 
                        selectedCount={selectedTransactionIds.length}
                        onRunAnalysis={handleRunAnalysis}
                      />
                    </div>
                  </ScrollArea>
                </div>
              </div>

              <div className="lg:col-span-2">
                <div className="bg-card border border-border rounded-lg overflow-hidden">
                  <div className="bg-secondary/50 px-6 py-4 xl:px-8 xl:py-6 2xl:px-10 2xl:py-8 border-b border-border">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-lg xl:text-xl 2xl:text-2xl">Select Transactions for Analysis</h2>
                        <p className="text-sm xl:text-base 2xl:text-lg text-muted-foreground mt-1">
                          Choose one or more transactions to include in your AI analysis
                        </p>
                      </div>
                      {selectedTransactionIds.length > 0 && (
                        <div className="bg-primary text-primary-foreground px-4 py-2 xl:px-6 xl:py-3 2xl:px-8 2xl:py-4 rounded-md">
                          <div className="text-sm xl:text-base 2xl:text-lg">Selected</div>
                          <div className="text-2xl xl:text-3xl 2xl:text-4xl">{selectedTransactionIds.length}</div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="p-6 xl:p-8 2xl:p-10">
                    <TransactionTable 
                      transactions={allTransactions}
                      selectedIds={selectedTransactionIds}
                      onSelectionChange={setSelectedTransactionIds}
                      loading={loading}
                    />
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="results">
            {analysisConfig && (
              <LLMAnalysisResultsDisplay
                config={analysisConfig}
                onBack={handleBackToAnalysis}
              />
            )}
          </TabsContent>

          <TabsContent value="replay">
            <CaseReplaySystem />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
