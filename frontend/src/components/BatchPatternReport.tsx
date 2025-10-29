import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { AlertTriangle, CheckCircle2, FileText, Upload } from "lucide-react";

interface BatchPatternReportProps {
  onBack: () => void;
}

export function BatchPatternReport({ onBack }: BatchPatternReportProps) {
  const currentDate = new Date().toLocaleString('en-US', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-card font-mono text-sm">
        <ScrollArea className="h-[calc(100vh-250px)]">
          <pre className="whitespace-pre leading-relaxed">
{`╔═══════════════════════════════════════════════════════════════════════════════╗
║                    🧠 LLM PATTERN ANALYSIS REPORT                            ║
║                    Generated: ${currentDate}                           ║
╠═══════════════════════════════════════════════════════════════════════════════╣
║                                                                               ║
║ EXECUTIVE SUMMARY                                                            ║
║ ─────────────────                                                           ║
║ Analyzed: 4 tokenized transactions                                          ║
║ Time Range: 14:15 - 14:32 (17 minutes)                                     ║
║ Combined Risk Score: 91/100 🔴 CRITICAL                                     ║
║                                                                               ║
║ 🎯 PRIMARY FINDING: Coordinated Account Takeover Attack                     ║
║                                                                               ║
║ The LLM has identified a sophisticated multi-vector attack using            ║
║ compromised tokens across different payment channels. All selected          ║
║ transactions belong to the same customer account but show impossible        ║
║ usage patterns.                                                             ║
║                                                                               ║
╠═══════════════════════════════════════════════════════════════════════════════╣
║                                                                               ║
║ DETAILED ANALYSIS                                                            ║
║ ─────────────────                                                           ║
║                                                                               ║
║ 1. TOKEN CORRELATION INSIGHTS                                               ║
║    ├─ Customer: John Doe (Customer ID: CUST-48291)                         ║
║    ├─ Account Age: 4 years, 7 months                                       ║
║    └─ Token Domains Compromised:                                           ║
║        • Apple Pay Token (TKN***4821) - Used in New York                   ║
║        • Network Token (TKN***7739) - Used in California                   ║
║        • Google Pay Token (TKN***3901) - Used in Texas                     ║
║        • Subscription Token (TKN***9983) - Used in Florida                 ║
║                                                                               ║
║ 2. IMPOSSIBLE TRAVEL PATTERN DETECTED 🚨                                    ║
║    ┌────────┬──────────────┬────────────┬─────────────┐                   ║
║    │ Time   │ Token        │ Location   │ Distance    │                   ║
║    ├────────┼──────────────┼────────────┼─────────────┤                   ║
║    │ 14:15  │ TKN***9983   │ Florida    │ --          │                   ║
║    │ 14:25  │ TKN***3901   │ Texas      │ 1,100 miles │                   ║
║    │ 14:28  │ TKN***7739   │ California │ 1,400 miles │                   ║
║    │ 14:32  │ TKN***4821   │ New York   │ 2,800 miles │                   ║
║    └────────┴──────────────┴────────────┴─────────────┘                   ║
║                                                                               ║
║    LLM Analysis: "Physical travel impossible. Maximum theoretical           ║
║    flight speed would require 195 minutes for this pattern."               ║
║                                                                               ║
║ 3. BEHAVIORAL ANOMALIES                                                     ║
║    • Spending Velocity: 847% increase vs. 30-day average                   ║
║    • Transaction Timing: Outside normal pattern (usually 9AM-5PM EST)      ║
║    • Merchant Categories: High-risk categories never used before           ║
║    • Amount Pattern: All just below S$500 reporting threshold             ║
║                                                                               ║
║ 4. DEVICE FINGERPRINT ANALYSIS                                             ║
║    ┌─────────────────────────────────────────────────┐                    ║
║    │ 🖥️ Unusual Device Characteristics Detected      │                    ║
║    ├─────────────────────────────────────────────────┤                    ║
║    │ • Apple Pay: Jailbroken iPhone detected        │                    ║
║    │ • Google Pay: Android Emulator (not real device)│                    ║
║    │ • Network Token: VPN + TOR exit node           │                    ║
║    │ • All using spoofed device IDs                 │                    ║
║    └─────────────────────────────────────────────────┘                    ║
║                                                                               ║
╠═══════════════════════════════════════════════════════════════════════════════╣
║                                                                               ║
║ EVIDENCE CHAIN                                                              ║
║ ──────────────                                                              ║
║                                                                               ║
║ [14:10] → Email change request received (unverified)                        ║
║    ↓                                                                        ║
║ [14:12] → Password reset using new email                                   ║
║    ↓                                                                        ║
║ [14:14] → Multiple token activation requests                               ║
║    ↓                                                                        ║
║ [14:15-14:32] → Rapid-fire transactions across all tokens                  ║
║                                                                               ║
╠═══════════════════════════════════════════════════════════════════════════════╣
║                                                                               ║
║ 🔴 RECOMMENDED ACTIONS                                                       ║
║ ───────────────────────                                                     ║
║                                                                               ║
║ IMMEDIATE (Automated):                                                       ║
║ [✓] Block all tokens for Customer CUST-48291                               ║
║ [✓] Freeze account pending verification                                    ║
║ [✓] Reverse pending transactions if possible                               ║
║                                                                               ║
║ URGENT (Manual):                                                             ║
║ [ ] Contact customer via original phone: (555) 123-4567                    ║
║ [ ] File SAR with FinCEN                                                   ║
║ [ ] Notify token service providers (Visa, Mastercard)                      ║
║ [ ] Review all accounts with similar email change patterns                 ║
║                                                                               ║
╚═══════════════════════════════════════════════════════════════════════════════╝`}
          </pre>
        </ScrollArea>
      </Card>

      {/* Action Buttons */}
      <Card className="p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button onClick={onBack} variant="outline">
              Back to Analysis
            </Button>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <FileText className="w-4 h-4" />
              Modify Actions
            </Button>
            <Button variant="destructive" className="gap-2">
              <AlertTriangle className="w-4 h-4" />
              Escalate
            </Button>
            <Button variant="default" className="gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Execute Actions
            </Button>
            <Button variant="secondary" className="gap-2">
              <Upload className="w-4 h-4" />
              Create Case in Clari5
            </Button>
          </div>
        </div>
      </Card>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 border-l-4 border-l-green-500">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
            <div>
              <h4 className="text-green-600">Automated Actions</h4>
              <p className="text-sm text-muted-foreground mt-1">
                3 actions executed successfully
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-amber-500">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />
            <div>
              <h4 className="text-amber-600">Pending Manual Review</h4>
              <p className="text-sm text-muted-foreground mt-1">
                4 actions require human verification
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-primary">
          <div className="flex items-start gap-3">
            <FileText className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <h4 className="text-primary">Analysis Confidence</h4>
              <p className="text-sm text-muted-foreground mt-1">
                92% confidence level in findings
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
