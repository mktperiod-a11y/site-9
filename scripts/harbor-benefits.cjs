const kinds=new Set(['join','event']);
function entries(data,id,today){
 return (data.services[id]||[]).filter(b=>kinds.has(b.kind)&&b.status!=='ended'&&
  (!b.expiresAt||b.expiresAt>=today)).map(b=>({...b,
   verified:b.status==='verified'&&Boolean(b.verifiedAt&&b.sourceUrl)}));
}
module.exports={entries};
