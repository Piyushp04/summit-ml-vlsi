const fs=require('fs'),assert=require('assert')
const html=fs.readFileSync('index.html','utf8')
const js=html.split('<script>')[1].split('</script>')[0]
global.document={body:{classList:{toggle(){},contains(){return false}}}};let value
global.localStorage={getItem(){return value},setItem(k,v){value=v}}
global.location={hash:'',protocol:'file:'};global.window={addEventListener(){}}
eval(js.split('sync();setInterval')[0]+ `
render=()=>{}
sync()
assert.equal(plan.length,90)
assert.equal(mins.reduce((a,b)=>a+b),120)
for(day=1;day<=90;day++){
 const h=daily();assert(!h.includes('undefined'));assert.equal((h.match(/<article/g)||[]).length,6)
 let [title,lab,id,t]=plan[day-1]
 if(!t)console.log(day,title,segment(id,t).chapter)
}
day=1;sync('start');assert(s.running);assert(s.running.until-s.running.at<=7200000)
s.running.at-=1500;localStorage.setItem(key,JSON.stringify(s));sync('pause');sync('check',{task:1,value:true});sync('note',{value:'works'});assert(data(1).done[1]&&data(1).note==='works')
assert(roadmap().includes('Week 13')&&resources().includes('HDLBits')&&catTimer().includes('Resume'))
updates?.close()
console.log('PASS')
`)



const app=html.split('<script>')[1]
assert(app.includes('data-current=') && app.includes('class="express"'))
assert(!app.includes('21600000') && !app.includes('Piyush'))
assert(html.includes('taskRise') && html.includes('pulseRing'))
for(const match of app.matchAll(/(?:^|\s)const recordings=(\{[^\n]+\})/g)){
 const ids=Object.values(JSON.parse(match[1]))
 assert.equal(ids.length,25)
 for(const i of ids)for(const n of [i,i+60])assert(fs.readFileSync('mochi/'+n+'.wav').toString('ascii',0,4)==='RIFF')
}
import('./speech.mjs').then(async ({convert})=>{
 const model=JSON.parse(fs.readFileSync('mochi-model.json'))
 const samples=Float32Array.from({length:24000},(_,i)=>Math.sin(i*.065)*.3)
 const bytes=Buffer.from(await convert(samples,model).arrayBuffer())
 assert.equal(bytes.toString('ascii',36,40),'data')
 assert.equal(bytes.readUInt32LE(40),samples.length*2)
 assert(bytes.slice(44).some(n=>n))
 console.log('Mochi speech and animation checks passed')
})
