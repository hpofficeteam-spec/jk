
'use client';
import { useCalculatorStore } from '@/store/useCalculatorStore';
import { calculateEMI } from '@/lib/masterCalculator';
import { useEffect } from 'react';

export default function CalculatorClient({bank}:{bank:any}){
  const {amount, rate, tenure, setRate} = useCalculatorStore();
  useEffect(()=>{setRate(bank.defaultRate)},[bank]);
  const {emi,total,interest,n} = calculateEMI(amount, rate, tenure);
  return (
    <main className="max-w-xl mx-auto p-4">
      <div className="min-h-[250px] bg-gray-100 border border-dashed flex items-center justify-center text-sm">AD SLOT - Header</div>
      <h1 className="text-2xl font-bold mt-4">{bank.name} {bank.type} EMI Calculator</h1>
      <div className="mt-6 p-6 bg-white rounded-2xl shadow">
        <div className="text-center">
          <p className="text-sm text-gray-500">MONTHLY EMI</p>
          <p className="text-3xl font-bold">₹{emi.toLocaleString('en-IN')}</p>
          <p className="text-xs mt-1">{n} EMIs • {tenure} years</p>
        </div>
        <div className="min-h-[250px] my-4 bg-gray-50 border border-dashed flex items-center justify-center">AD SLOT - Between Input & Chart</div>
      </div>
      <footer className="text-center text-xs text-gray-400 mt-8">Created by Jitendra Kushwaha</footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
        "@context":"https://schema.org","@type":"FinancialProduct","name": bank.title,
        "offers":{"@type":"Offer","interestRate": rate}
      })}}/>
    </main>
  );
}
