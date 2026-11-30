const {treatments} = require('./data/data');
// Fictional alternative plans, never add their percentages to the customer's policy.
const catalog={
 dental:[['Dental Restore',16,80,900,6,'Restorative visits and future ceramic crowns'],['Dental Complete',29,100,1600,9,'Preventive visits and major dental work']],
 consult:[['Consult Plus',12,95,2000,1,'GP and specialist consultations'],['Consult Complete',21,100,3000,2,'GP, specialist and follow-up visits']],
 diagnostic:[['Diagnostics Plus',15,95,3000,2,'Prescribed lab tests, imaging and rehabilitation'],['Diagnostics Complete',24,100,5000,3,'Extended imaging and prescribed therapy benefits']],
 hospital:[['Hospital Plus',32,95,45000,6,'Emergency visits and eligible inpatient care'],['Hospital Complete',49,100,70000,9,'Day surgery and extended inpatient benefits']]
};
function options(service){const cat=treatments[service]?.cat;return (catalog[cat]||[]).map(([name,premium,rate,limit,wait,benefit],i)=>({id:cat+'-'+i,name,premium,rate,limit,wait,benefit}));}
function gap(policy,service,prices=[]){const t=treatments[service], c=policy.clauses.find(x=>x.treatment===service);if(!t||!c||(!c.excluded&&!Number.isFinite(c.coverage)))return null;
 const lim=policy.limits?.[t.cat]??(policy.annualLimit!=null?{limit:policy.annualLimit,used:policy.annualUsed||0}:null);
 const rate=c.excluded?0:c.coverage,remaining=lim?Math.max(0,lim.limit-lim.used):null;
 const limited=remaining!==null&&(remaining===0||prices.some(p=>p*rate/100-(c.copay||0)>remaining));
 if(rate>=100&&!c.copay&&!limited)return null;
 const products=options(service).filter(p=>p.rate>rate||(p.rate===rate&&(c.copay||limited&&p.limit>remaining)));
 return {service,label:t.label,policy:policy.name,clause:c.id,rate,excluded:!!c.excluded,approval:!!c.needsPreauth,copay:c.copay||0,wait:c.waitingMonths||0,limit:lim?.limit??null,remaining,limited,products};}
module.exports={gap,options};
