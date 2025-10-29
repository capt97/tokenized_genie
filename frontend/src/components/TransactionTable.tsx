import React from "react";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { AlertTriangle, AlertCircle, Info, Clock, MapPin } from "lucide-react";
import { Transaction } from "../data/transactions";

interface TransactionTableProps {
  transactions: Transaction[];
  selectedIds?: string[];
  onSelectionChange?: (selectedIds: string[]) => void;
  loading?: boolean; // Added loading prop
}

export function TransactionTable({ 
  transactions, 
  selectedIds = [],
  onSelectionChange,
  loading = false // Default loading to false
}: TransactionTableProps) {
  if (loading) {
    return (
      <Card className="w-full flex items-center justify-center p-6">
        <p className="text-muted-foreground">Loading transactions...</p>
      </Card>
    );
  }

  const handleSelectTransaction = (id: string) => {
    if (!onSelectionChange) return;
    
    if (selectedIds.includes(id)) {
      onSelectionChange(selectedIds.filter((selectedId) => selectedId !== id));
    } else {
      onSelectionChange([...selectedIds, id]);
    }
  };

  const handleSelectAll = () => {
    if (!onSelectionChange) return;
    
    if (selectedIds.length === transactions.length) {
      onSelectionChange([]);
    } else {
      onSelectionChange(transactions.map((t) => t.id));
    }
  };
  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high":
        return <AlertTriangle className="w-4 h-4 text-destructive" />;
      case "medium":
        return <AlertCircle className="w-4 h-4 text-amber-600" />;
      case "low":
        return <Info className="w-4 h-4 text-blue-600" />;
      default:
        return null;
    }
  };

  const getPriorityBadgeVariant = (priority: string) => {
    switch (priority) {
      case "high":
        return "destructive";
      case "medium":
        return "secondary";
      case "low":
        return "outline";
      default:
        return "outline";
    }
  };

  const getRiskScoreColor = (score: number) => {
    if (score >= 80) return "text-destructive";
    if (score >= 60) return "text-amber-600";
    return "text-green-600";
  };

  const formatTime = (datetime: string) => {
    const time = datetime.split(" ")[1];
    return time;
  };

  return (
    <Card className="w-full">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3>Transaction Results</h3>
            <p className="text-muted-foreground">
              Showing {transactions.length} transactions
              {selectedIds.length > 0 && (
                <span className="ml-2 text-primary">
                  ({selectedIds.length} selected)
                </span>
              )}
            </p>
          </div>
          {onSelectionChange && (
            <div className="flex items-center gap-2">
              <Checkbox
                id="select-all"
                checked={selectedIds.length === transactions.length && transactions.length > 0}
                onCheckedChange={handleSelectAll}
              />
              <Label htmlFor="select-all" className="cursor-pointer text-sm">
                Select All
              </Label>
            </div>
          )}
        </div>
      </div>
      <ScrollArea className="h-[calc(100vh-300px)]">
        <div className="p-4 space-y-3">
          {transactions.map((transaction) => (
            <Card
              key={transaction.id}
              className={`p-4 hover:bg-accent/50 transition-colors ${
                selectedIds.includes(transaction.id) ? "bg-primary/5 border-primary" : ""
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Checkbox */}
                {onSelectionChange && (
                  <div className="pt-1">
                    <Checkbox
                      checked={selectedIds.includes(transaction.id)}
                      onCheckedChange={() => handleSelectTransaction(transaction.id)}
                    />
                  </div>
                )}
                
                <div className="flex-1 flex items-start justify-between gap-4">
                {/* Left section - Main info */}
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span className="text-sm">{formatTime(transaction.time)}</span>
                    </div>
                    <span className="font-mono text-sm">
                      {transaction.tokenNumber}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {transaction.tokenType}
                    </Badge>
                  </div>

                  <div className="flex items-start gap-2">
                    <div className="flex-1">
                      <p className="font-medium">{transaction.merchant}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <MapPin className="w-3 h-3 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          {transaction.location}
                        </span>
                        <span className="text-sm text-muted-foreground">•</span>
                        <span className="text-sm text-muted-foreground">
                          {transaction.merchantCategory}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right section - Amount, Risk, Priority */}
                <div className="flex flex-col items-end gap-2 min-w-[140px]">
                  <div className="text-right">
                    <p className="font-semibold">
                      S${transaction.amount.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </p>
                    <div className="flex items-center justify-end gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">
                        Risk:
                      </span>
                      <span
                        className={`text-sm font-medium ${getRiskScoreColor(
                          transaction.riskScore
                        )}`}
                      >
                        {transaction.riskScore}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {getPriorityIcon(transaction.priority)}
                    <Badge
                      variant={
                        getPriorityBadgeVariant(transaction.priority) as any
                      }
                      className="text-xs"
                    >
                      {transaction.priority}
                    </Badge>
                  </div>
                </div>
              </div>
              </div>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </Card>
  );
}
