export function filterPlaces(places,{query='',category='all',preferences=[],personalized=false}={}){
 const q=query.trim().toLowerCase();
 return places.filter(p=>(!q||[p.name,p.address,p.description,...p.features].join(' ').toLowerCase().includes(q))&&(category==='all'||p.features.includes(category))&&(!personalized||preferences.every(f=>p.features.includes(f)))).sort((a,b)=>(a.distance??Infinity)-(b.distance??Infinity));
}
export function sumExpenses(items){return items.reduce((total,item)=>total+(Number.isFinite(Number(item.cost))?Number(item.cost):0),0)}
export const toggleItem=(items,id)=>items.includes(id)?items.filter(x=>x!==id):[...items,id];
export const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
export function readState(storage){
 const defaults={saved:[],preferences:[],personalized:false,theme:'system',large:false,contrast:false,motion:false,schedule:[],trips:[],contributions:[],reviews:[],reports:[]};
 try{return {...defaults,...JSON.parse(storage.getItem('waypoint-v1')||'{}')}}catch{return defaults}
}
