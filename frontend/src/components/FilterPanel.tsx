import { useState } from "react";
import { Card } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Slider } from "./ui/slider";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { ScrollArea } from "./ui/scroll-area";
import { Search, AlertTriangle, AlertCircle, Info } from "lucide-react";

// ----- TYPES -----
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

interface FilterPanelProps {
  onFilterChange?: (filters: FilterState) => void;
  onClearFilters?: () => void;
}

// ----- COMPONENT -----
export function FilterPanel({ onFilterChange, onClearFilters }: FilterPanelProps) {
  const defaultState: FilterState = {
    dateFrom: "2025-01-15",
    dateTo: "2025-01-15",
    includeToday: true,
    tokenTypes: {
      applePay: true,
      googlePay: true,
      networkToken: true,
      merchantToken: true,
      subscription: true,
      oneTime: false,
    },
    minAmount: "100",
    maxAmount: "10000",
    riskScore: [65],
    merchantCategories: {
      ecommerce: true,
      digitalGoods: true,
      crypto: true,
      gaming: true,
      groceries: false,
      gasStations: false,
    },
  };

  const [filters, setFilters] = useState<FilterState>(defaultState);

  const handleTokenTypeChange = (key: keyof FilterState["tokenTypes"]) => {
    setFilters((prev) => ({
      ...prev,
      tokenTypes: {
        ...prev.tokenTypes,
        [key]: !prev.tokenTypes[key],
      },
    }));
  };

  const handleMerchantCategoryChange = (
    key: keyof FilterState["merchantCategories"]
  ) => {
    setFilters((prev) => ({
      ...prev,
      merchantCategories: {
        ...prev.merchantCategories,
        [key]: !prev.merchantCategories[key],
      },
    }));
  };

  const handleApplyFilters = () => {
    if (onFilterChange) {
      onFilterChange(filters);
    }
  };

  const handleClearFilters = () => {
    setFilters(defaultState);
    if (onClearFilters) onClearFilters();
  };

  const handleSaveFilterSet = () => {
    // Save filter set logic here if needed
  };

  return (
    <Card className="w-full max-w-md">
      {/* Header */}
      <div className="p-6 pb-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Search className="w-5 h-5" />
          <h2 className="uppercase tracking-wide">
            Choose the appropriate filters
          </h2>
        </div>
      </div>
      <ScrollArea className="h-[calc(100vh-300px)]">
        <div className="p-6 space-y-6">
          {/* Date Range */}
          <div className="space-y-3">
            <Label>Date Range:</Label>
            <div className="flex items-center gap-2">
              <Input
                type="date"
                value={filters.dateFrom}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    dateFrom: e.target.value,
                  }))
                }
                className="flex-1"
              />
              <span className="text-muted-foreground">to</span>
              <Input
                type="date"
                value={filters.dateTo}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    dateTo: e.target.value,
                  }))
                }
                className="flex-1"
              />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                id="include-today"
                checked={filters.includeToday}
                onCheckedChange={(checked) =>
                  setFilters((prev) => ({
                    ...prev,
                    includeToday: checked === true,
                  }))
                }
              />
              <Label htmlFor="include-today" className="cursor-pointer">
                Include today's transactions
              </Label>
            </div>
          </div>
          {/* Token Types */}
          <div className="space-y-3">
            <Label>Token Types:</Label>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(filters.tokenTypes).map(([key, value]) => (
                <div className="flex items-center gap-2" key={key}>
                  <Checkbox
                    id={key}
                    checked={value}
                    onCheckedChange={() => handleTokenTypeChange(key as keyof FilterState["tokenTypes"])}
                  />
                  <Label htmlFor={key} className="cursor-pointer">
                    {key
                      .replace(/([A-Z])/g, " $1")
                      .replace(/^./, (str) => str.toUpperCase())}
                  </Label>
                </div>
              ))}
            </div>
          </div>
          {/* Risk Score */}
          <div className="space-y-3">
            <Label>Risk Score:</Label>
            <div className="space-y-2">
              <Slider
                value={filters.riskScore}
                onValueChange={(value) =>
                  setFilters((prev) => ({ ...prev, riskScore: value }))}
                min={0}
                max={100}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {filters.riskScore[0]}
                </span>
                <span className="text-muted-foreground">100</span>
              </div>
            </div>
          </div>
          {/* Transaction Amount */}
          <div className="space-y-3">
            <Label>Transaction Amount:</Label>
            <div className="flex items-center gap-2">
              <div className="flex-1">
                <Label htmlFor="min-amount">Min:</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    $
                  </span>
                  <Input
                    id="min-amount"
                    type="number"
                    value={filters.minAmount}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        minAmount: e.target.value,
                      }))
                    }
                    className="pl-6"
                  />
                </div>
              </div>
              <div className="flex-1">
                <Label htmlFor="max-amount">Max:</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    $
                  </span>
                  <Input
                    id="max-amount"
                    type="number"
                    value={filters.maxAmount}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        maxAmount: e.target.value,
                      }))
                    }
                    className="pl-6"
                  />
                </div>
              </div>
            </div>
          </div>
          {/* Merchant Category */}
          <div className="space-y-3">
            <Label>Merchant Category:</Label>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(filters.merchantCategories).map(([key, value]) => (
                <div className="flex items-center gap-2" key={key}>
                  <Checkbox
                    id={key}
                    checked={value}
                    onCheckedChange={() => handleMerchantCategoryChange(key as keyof FilterState["merchantCategories"])}
                  />
                  <Label htmlFor={key} className="cursor-pointer">
                    {key
                      .replace(/([A-Z])/g, " $1")
                      .replace(/^./, (str) => str.toUpperCase())}
                  </Label>
                </div>
              ))}
            </div>
          </div>
          {/* Alert Status (just UI, not filterable) */}
          <div className="space-y-3">
            <Label>Alert Status:</Label>
            <div className="space-y-2">
              <div className="flex items-center gap-2 p-2 rounded-md bg-destructive/10 text-destructive">
                <AlertTriangle className="w-4 h-4" />
                <span>High Priority (247)</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-md bg-amber-500/10 text-amber-600">
                <AlertCircle className="w-4 h-4" />
                <span>Medium Priority (892)</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-md bg-blue-500/10 text-blue-600">
                <Info className="w-4 h-4" />
                <span>Low Priority (1,341)</span>
              </div>
            </div>
          </div>
          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button onClick={handleApplyFilters} className="flex-1">
              Apply Filters
            </Button>
            <Button
              onClick={handleClearFilters}
              variant="secondary"
              className="flex-1"
            >
              Clear Filters
            </Button>
            <Button
              onClick={handleSaveFilterSet}
              variant="outline"
              className="flex-1"
            >
              Save Filter Set
            </Button>
          </div>
        </div>
      </ScrollArea>
    </Card>
  );
}
