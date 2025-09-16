import React from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input'; 
import { Label } from '../ui/label';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { useProjectStore } from '@/stores/projectStore';

const AdditionalCurrency: React.FC = () => {
  const { currentProject, updateAdditionalCurrency } = useProjectStore();
  
  // Access the first additional currency in the array (or use defaults)
  const firstCurrency = currentProject.additionalCurrencies?.[0] || { currency: 'EUR', factor: 0 };
  const additionalCurrency = firstCurrency.currency;
  const conversionFactor = firstCurrency.factor;

  const currencies = [
    { value: 'EUR', label: 'EUR - Euro' },
    { value: 'GBP', label: 'GBP - British Pound Sterling' },
    { value: 'AZN', label: 'AZN - Azerbaijani Manat' },
    { value: 'JPY', label: 'JPY - Japanese Yen' },
  ];

  const handleLogSettings = () => {
    console.log('Current currency settings:', { additionalCurrency, conversionFactor });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-end">
        <Button onClick={handleLogSettings}>
          Log Currency Settings
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* --- FIXED: Rewrote the Select component using the correct composable pattern --- */}
        <div className="space-y-2">
          <Label htmlFor="additionalCurrency">Additional Currency</Label>
          <Select
            value={additionalCurrency}
            onValueChange={(value) => updateAdditionalCurrency(0, { currency: value })}
          >
            <SelectTrigger id="additionalCurrency">
              <SelectValue placeholder="Select a currency" />
            </SelectTrigger>
            <SelectContent>
              {currencies.map((currency) => (
                <SelectItem key={currency.value} value={currency.value}>
                  {currency.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* --- FIXED: Replaced incorrect props with Label and a helper text paragraph --- */}
        <div className="space-y-2">
          <Label htmlFor="conversionFactor">Conversion Factor</Label>
          <Input
            value={String(conversionFactor)}
            onChange={(value) => updateAdditionalCurrency(0, { factor: parseFloat(value) || 0 })}
            placeholder="Enter conversion factor"
            type="number"
            step="0.0001"
            min="0"
          />
          <p className="text-sm text-muted-foreground">
            Conversion rate from base currency.
          </p>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 mb-2">Conversion Preview</h4>
        <p className="text-blue-700 text-sm">
          1 {currentProject.baseCurrency || 'USD'} = {Number(conversionFactor).toFixed(4)} {additionalCurrency}
        </p>
        <p className="text-blue-700 text-sm">
          100 {currentProject.baseCurrency || 'USD'} = {(Number(conversionFactor) * 100).toFixed(4)} {additionalCurrency}
        </p>
      </div>
    </div>
  );
};

export default AdditionalCurrency;