
import {create} from 'zustand';
type State = {amount:number; rate:number; tenure:number; setAmount:(v:number)=>void; setRate:(v:number)=>void; setTenure:(v:number)=>void;};
export const useCalculatorStore = create<State>((set)=>({
  amount: 500000, rate: 11.5, tenure: 5,
  setAmount: (v)=>set({amount:v}),
  setRate: (v)=>set({rate:v}),
  setTenure: (v)=>set({tenure:v}),
}));
