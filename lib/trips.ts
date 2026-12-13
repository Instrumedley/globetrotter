export type Trip = {country:string; flag:string; places:string[]};
export type Year = {year:number; trips:Trip[]};
export function parseRows(rows: unknown[][]): Year[] {
 return (rows[0] ?? []).flatMap((header,col) => {
  if (!/^\d{4}$/.test(String(header).trim())) return [];
  const trips = rows.slice(1).flatMap(row => {
   const lines=String(row[col]??'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
   if(!lines.length) return [];
   const flag=lines[0].match(/^[\u{1F1E6}-\u{1F1FF}]{2}/u)?.[0]??'';
   const first=lines[0].slice(flag.length).trim();
   const [country,...rest]=first.split(/\s+-\s+/);
   return [{country:country.trim(),flag,places:[rest.join(' - ').trim(),...lines.slice(1)].filter(Boolean)}];
  }).reverse();
  return [{year:Number(header),trips}];
 }).sort((a,b)=>a.year-b.year);
}
