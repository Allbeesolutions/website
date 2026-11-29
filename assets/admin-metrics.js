(function(root){
  'use strict';
  // Recorded order amounts are not a bank settlement or net-revenue ledger.
  const paidStatuses=new Set(['Payment Confirmed','Details Submitted','Designing','First Preview Ready','Revision Requested','Revision In Progress','Final Approval','Delivered','Completed','Review','New']);
  function paid(orders){
    const seen=new Set();
    // When duplicate rows conflict, exclude the payment rather than count a stale paid record.
    const excluded=new Set(orders.filter(o=>!paidStatuses.has(o.status)).map(o=>String(o.payment_id||'').trim()).filter(Boolean));
    return orders.filter(o=>{
      const id=String(o.payment_id||'').trim(), amount=Number(o.amount);
      if(!id||seen.has(id)||excluded.has(id)||!paidStatuses.has(o.status)||!Number.isFinite(amount)||amount<=0)return false;
      seen.add(id);return true;
    });
  }
  function linkedConversion(orders,leads){
    const ids=new Set(leads.map(l=>String(l.id||'').trim()).filter(Boolean));
    const linked=new Set(paid(orders).map(o=>String(o.lead_id||'').trim()).filter(id=>ids.has(id)));
    return {linked:linked.size,total:ids.size,rate:ids.size?Math.round(linked.size/ids.size*100):null};
  }
  function sum(orders){return orders.reduce((a,o)=>a+Number(o.amount),0);}
  root.AllBeeMetrics=Object.freeze({paid,linkedConversion,sum});
})(globalThis);
