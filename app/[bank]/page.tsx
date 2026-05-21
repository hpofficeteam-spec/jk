
import bankData from '@/data/bank-data.json';
import { calculateEMI } from '@/lib/masterCalculator';
import CalculatorClient from './CalculatorClient';

export async function generateStaticParams(){
  return bankData.map(b=>({bank: b.slug}));
}

export async function generateMetadata({params}:{params:{bank:string}}){
  const bank = bankData.find(b=>b.slug===params.bank);
  return {
    title: bank?.title,
    description: bank?.description,
    alternates: {canonical: `https://yourdomain.com/${bank?.slug}/`},
  };
}

export default function Page({params}:{params:{bank:string}}){
  const bank = bankData.find(b=>b.slug===params.bank)!;
  return <CalculatorClient bank={bank} />;
}
