const kinds=new Set(['join','event']);
function entries(data,id,today){
 return (data.services[id]||[]).filter(b=>kinds.has(b.kind)&&b.status!=='ended'&&
  (!b.expiresAt||b.expiresAt>=today)).map(b=>({...b,
   verified:b.status==='verified'&&Boolean(b.verifiedAt&&b.sourceUrl)}));
}
function topSignups(data,rows,today,limit=3){
 return rows.map((service,order)=>{
  const options=entries(data,service.id,today).filter(b=>b.kind==='join').map(b=>{
   const match=b.text.match(/([\d,]+)\s*(BP|P|B)\b/);
   return match?{benefit:b,amount:Number(match[1].replaceAll(',',''))}:null;
  }).filter(Boolean).sort((a,b)=>b.amount-a.amount);
  return options.length?{...service,...options[0],order}:null;
 }).filter(Boolean).sort((a,b)=>b.amount-a.amount||a.order-b.order).slice(0,limit);
}
module.exports={entries,topSignups};
