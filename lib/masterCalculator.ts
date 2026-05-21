
export function calculateEMI(P:number, annualRate:number, years:number){
  const r = annualRate/12/100;
  const n = years*12;
  const emi = P * r * Math.pow(1+r,n) / (Math.pow(1+r,n)-1);
  const total = emi * n;
  const interest = total - P;
  return {emi: Math.round(emi), total: Math.round(total), interest: Math.round(interest), n};
}
export function amortizationSchedule(P:number, rate:number, years:number){
  const {emi} = calculateEMI(P,rate,years);
  const r = rate/12/100;
  let bal = P;
  const yearly = [];
  for(let y=1;y<=years;y++){
    let yInt=0, yPrin=0;
    for(let m=0;m<12;m++){
      const i = bal*r;
      const p = emi - i;
      yInt+=i; yPrin+=p; bal-=p;
    }
    yearly.push({year:y, principal:Math.round(yPrin), interest:Math.round(yInt), balance:Math.max(0,Math.round(bal))});
  }
  return yearly;
}
