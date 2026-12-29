export type Config={body:number,max:number,post:number|null,april?:number|null,goal:number,step:number}
export const initial:Config={body:80,max:50,post:null,goal:60,step:.5}
export type Row={kg:number|null,reps:number|null,pct:number|null,count:number|null,target:number|null}
export type Entry={baseline?:{body:number,max:number},body:number,max:number,rows:Row[],day:string,note:string,skip:boolean}
export type Logs=Record<number,Entry>
type Part=[number,number,number]
type Week=[Part,Part,Part,Part?]
export const plan:Week[]=[
 [[4,4,78],[5,2,70],[1,1,88],[3,3,80]],
 [[5,3,80],[5,2,72],[1,1,90],[4,2,83]],
 [[4,3,83],[5,2,74],[1,1,92],[3,2,85]],
 [[4,2,85],[4,2,72],[1,1,95],[3,1,88]],
 [[3,2,82],[3,2,70],[1,1,93],[2,1,82]],
 [[2,2,75],[2,1,70],[3,1,100]],
 [[2,3,65],[3,2,65],[3,3,70]],
 [[4,4,76],[4,2,70],[3,3,81]],
 [[5,3,81],[5,2,72],[1,1,88],[3,3,82]],
 [[4,3,83],[5,2,73],[1,1,91],[3,2,85]],
 [[4,2,85],[4,2,72],[1,1,93],[3,2,85]],
 [[3,2,86],[4,2,72],[1,1,95],[2,1,88]],
 [[3,2,81],[3,2,70],[1,1,93],[1,1,80]],
 [[2,2,75],[2,1,70],[3,1,100]],
 [[2,3,65],[3,2,65],[3,3,70]],
 [[3,4,73],[4,2,68],[3,3,78]],
 [[4,4,76],[5,2,70],[4,3,81]],
 [[5,3,79],[5,2,72],[4,2,84]]
]
export const stages=['Kisajakso','Kisajakso','Kisajakso','Kisajakso','Kevennys','Kisaviikko','Palautuminen','Perusvoima','Voima','Maksimivoima','Maksimivoima','Viimeistely','Kevennys','Kisaviikko','Palautuminen','Perusvoima','Perusvoima','Perusvoima']

export const cycleMax=(i:number,c:Config)=>i<18?c.max:i<42?c.post??c.max:c.april??c.post??c.max
export const days=['Maanantai','Keskiviikko','Lauantai']
export const short=['Ma','Ke','La']
export const test=(i:number)=>i===17||i===41
export const title=(i:number)=>i===17?'SM-kisat':i===41?'Suomen Cup':[6,14].includes(Math.floor(i/3))?['Palauttava','Tekniikka','Kevyt voima'][i%3]:[5,13].includes(Math.floor(i/3))?['Kevyt voima','Herättely','Kisa'][i%3]:i===14||i===38?'Avausveto':i>=45&&i%3===2?'Perusvoima':['Voima','Nopeus','Maksimivoima'][i%3]
export const rest=[210,120,270]
export const parts=(i:number):Part[]=>{
 const w=plan[Math.floor(i/3)],j=i%3
 return j===2&&w[3]?[w[2],w[3]]:[w[j]!]
}
export const high=(i:number)=>parts(i)[0][2]
export const fmt=(n:number)=>String(Math.round(n*100)/100).replace('.',',')
export const plus=(n:number)=>(n>0?'+':'')+fmt(n)
export const num=(s:string)=>s.trim()===''?NaN:Number(s.trim().replace(',','.'))
export const calc=(body:number,max:number,pct:number,step:number)=>Math.max(0,Math.round(((body+max)*pct/100-body+1e-8)/step)*step)
export const when=(i:number)=>new Date(Date.UTC(2027,0,4+Math.floor(i/3)*7+[0,2,5][i%3])).toISOString().slice(0,10)
export const fi=(iso:string,year=false)=>{
 const [y,m,d]=iso.split('-')
 return Number(d)+'.'+Number(m)+'.'+(year?y:'')
}
const month=['tammi','helmi','maalis','huhti','touko','kesä','heinä','elo','syys','loka','marras','joulu']
export function span(w:number,wide=false){
 const a=new Date(when(w*3)), b=new Date(a.getTime()+6*86400000)
 const l=a.getUTCMonth()===b.getUTCMonth()?a.getUTCDate()+'.':fi(when(w*3))
 return l+'–'+b.getUTCDate()+'.'+(wide?' '+month[b.getUTCMonth()]+'kuuta 2027':(b.getUTCMonth()+1)+'.')
}
export function prescription(i:number){
 if(test(i))return '93 % · 98–100 % · oma valinta'
 return parts(i).map(([s,r,p])=>s+' × '+r+' / '+p+' %').join('  +  ')
}
export function make(i:number,c:Config,body=c.body):Entry{
 const max=cycleMax(i,c)
 const rows:Row[]=[]
 const add=(count:number,pct:number|null)=>rows.push({kg:null,reps:null,count,pct,target:pct==null?null:calc(body,max,pct,c.step)})
 if(test(i)){add(1,93);add(1,99);add(1,null)}
 else for(const [sets,count,pct] of parts(i))for(let k=0;k<sets;k++)add(count,pct)
 return {body,max,rows,note:'',day:when(i),skip:false}
}
export const best=(e?:Entry)=>{
 if(!e||e.skip)return null
 const lifts=e.rows.filter(r=>r.kg!=null&&r.reps!=null&&r.reps>0).map(r=>r.kg!)
 return lifts.length?Math.max(...lifts):null
}
export function guide(i:number){
 if(test(i))return (i===41?'Hämeenlinna 10.4.':'Helsinki 13.2.')+' Aloita varmasti hallitsemallasi painolla. Jos avaus sujuu, tähtää 98–100 prosenttiin. Valitse kolmas paino toisen vedon perusteella. Merkitse hyväksyttyyn vetoon 1 toisto ja hylättyyn 0.'
 if(i===35)return 'Jakson raskain harjoitusveto. Nosta 95 prosenttiin vain, jos lämmittely on sujuva. Jos 90 % on jo raskas, jätä viimeinen korotus tekemättä. Älä yritä ennätystä tänään.'
 if(i===39||i===15)return 'Tee kaksi helppoa kahden vedon sarjaa. Jätä ylimääräiset vedot, raskaat soudut ja otevoimaharjoitukset pois kisaviikolla.'
 if(i===40||i===16)return 'Tee kaksi nopeaa yksittäistä vetoa. Lepää leuanvedosta torstai ja perjantai ennen lauantain kilpailua.'
 if(i===14||i===38)return 'Kokeile suunniteltua avauspainoa. Jos veto on hidas, valitse kisoihin kevyempi avaus.'
 if([6,14].includes(Math.floor(i/3)))return 'Pidä vedot kisojen jälkeen kevyinä. Jätä vähintään neljä toistoa varastoon. Voit myös levätä tarpeen mukaan.'
 if([4,12].includes(Math.floor(i/3)))return 'Kevennä tällä viikolla. Jätä vähintään kolme toistoa varastoon ja keskity puhtaaseen tekniikkaan.'
 if(i>=45&&i%3===2)return 'Tee tasaisia sarjoja täydestä ojennuksesta. Jätä vähintään kaksi puhdasta toistoa varastoon. Tällä jaksolla ei testata maksimia.'
 return ['Vedä vastaotteella täydestä ojennuksesta. Laskeudu hallitusti ja jätä 1–2 puhdasta toistoa varastoon.','Lähde jokaiselle vedolle pysähdyksestä. Vedä mahdollisimman nopeasti ja lopeta, kun vauhti selvästi hidastuu.','Ojenna kyynärpäät ja odota lähtökomentoa. Vie leuan kärki selvästi tangon yli. Jätä raskaimpaankin vetoon hieman varaa.'][i%3]
}

// A weekly override is independent of the three training records.
export type Weekly={body:number|null,max:number|null,day:string}
export type Weeks=Record<number,Weekly>
export function bounds(w:number) {
 const monday=when(w*3)
 const sunday=new Date(Date.parse(monday)+6*86400000).toISOString().slice(0,10)
 return {monday,sunday}
}
export function weekValues(w:number,c:Config,weeks:Weeks,logs:Logs){
 const item=weeks[w]
 const sessions=[logs[w*3],logs[w*3+1],logs[w*3+2]].filter(e=>e&&!e.skip)
 const measured=sessions.map(best).filter((v):v is number=>v!==null)
 const top=measured.length?Math.max(...measured):null
 let source=w-1
 while(source>=0&&weeks[source]?.body==null)source--
 const previous=source>=0?weeks[source].body!:c.body
 const baseMax=cycleMax(w*3,c)
 const defaultBody=sessions[0]?.baseline?.body??sessions[0]?.body??previous
 const defaultMax=sessions[0]?.baseline?.max??sessions[0]?.max??baseMax
 const body=item?.body??defaultBody
 const max=item?.max??defaultMax
 const bodyInfo=item?.body!=null?'Punnittu '+fi(item.day):sessions[0]&&defaultBody!==previous?'Treenistä':source>=0?'Viikolta '+(source+1):'Oletus'
 return {body,max,total:body+max,source,bodyInfo,top,defaultBody,defaultMax,baseMax,previous}
}
export type WeekValues=ReturnType<typeof weekValues>
export function effort(body:number,max:number,added:number){
 return Math.round(1000*(body+added)/(body+max))/10
}
export function asConfig(c:Config,v:WeekValues):Config{
 return {...c,body:v.body,max:v.max,post:v.max,april:v.max}
}
