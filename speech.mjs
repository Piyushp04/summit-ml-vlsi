/* Browser adaptation of the trained spectral residual network. */
let engine,weights
const bands=Array.from({length:31},(_,i)=>800*(11500/800)**(i/30)-700)
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
function dense(x,w,b){
 const y=b.slice()
 for(let j=0;j<x.length;j++)for(let k=0;k<y.length;k++)y[k]+=x[j]*w[j][k]
 return y
}
function fft(x,y,inv){
 const n=x.length
 for(let i=1,j=0;i<n;i++){
  let m=n>>1
  while(j&m){j^=m;m>>=1}
  j|=m
  if(i<j){[x[i],x[j]]=[x[j],x[i]];[y[i],y[j]]=[y[j],y[i]]}
 }
 for(let size=2;size<=n;size*=2){
  const step=(inv?2:-2)*Math.PI/size
  for(let j=0;j<size/2;j++){
   const c=Math.cos(step*j),s=Math.sin(step*j)
   for(let a=j;a<n;a+=size){
    const b=a+size/2,r=c*x[b]-s*y[b],i=s*x[b]+c*y[b]
    x[b]=x[a]-r;y[b]=y[a]-i;x[a]+=r;y[a]+=i
   }
  }
 }
}
export function convert(data,w){
 const N=1024,hop=256,out=new Float32Array(data.length)
 const win=Float64Array.from({length:N},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/N))
 let sum=0,count=0
 for(let pos=-768;pos<data.length;pos+=hop){
  const x=win.map((a,i)=>a*(data[pos+i]||0)),y=new Float64Array(N)
  let score=.49,hz=0
  for(let lag=57;lag<=202;lag++){
   let p=0,q=.0001
   for(let k=200;k<680;k+=3){const a=x[k],b=x[k+lag];p+=2*a*b;q+=a*a+b*b}
   if(p/q>score){score=p/q;hz=24000/lag}
  }
  if(hz){
   fft(x,y,false)
   const env=bands.map(f=>{
    let e=1e-10
    for(let i=Math.max(0,Math.round(f*N/24000)-5);i<=Math.round(f*N/24000)+5;i++)e+=x[i]**2+y[i]**2
    return Math.log(e)
   })
   const avg=env.reduce((a,b)=>a+b)/31
   const raw=env.map(v=>v-avg).concat(Math.log(hz))
   const z=raw.map((v,i)=>clamp((v-w.mu[i])/w.sd[i],-3,3))
   const residual=dense(dense(z,w.W,w.b).map(Math.tanh),w.V,w.c)
   const shift=z.map((v,i)=>(v+.65*residual[i])*w.ts[i]+w.tm[i]-raw[i])
   sum+=shift[31];count++
   for(let i=0;i<N;i++){
    const f=Math.min(i,N-i)*24000/N,b=clamp(30*Math.log((700+f)/800)/Math.log(11500/800),0,30)
    const j=Math.floor(b),gain=Math.exp(.27*clamp(shift[j]+(b-j)*(shift[j+1]-shift[j]),-2.5,2.5))
    x[i]*=gain;y[i]*=gain
   }
   fft(x,y,true)
  }
  for(let i=0;i<N;i++)if(pos+i>=0&&pos+i<out.length)out[pos+i]+=x[i]*win[i]/(hz?1536:1.5)
 }
 let peak=.01
 for(const n of out)peak=Math.max(peak,Math.abs(n))
 const speed=clamp(Math.exp(.37*sum/Math.max(1,count)),1.08,1.34)
 const buf=new ArrayBuffer(44+out.length*2),v=new DataView(buf),rate=Math.round(24000*speed)
 for(const [i,s] of [[0,'RIFF'],[8,'WAVEfmt '],[36,'data']])new Uint8Array(buf,i,s.length).set(new TextEncoder().encode(s))
 for(const [i,n] of [[4,buf.byteLength-8],[16,16],[24,rate],[28,rate*2],[40,out.length*2]])v.setUint32(i,n,true)
 for(const [i,n] of [[20,1],[22,1],[32,2],[34,16]])v.setUint16(i,n,true)
 out.forEach((n,i)=>v.setInt16(44+i*2,28000*n/peak,true))
 return new Blob([buf],{type:'audio/wav'})
}
export async function generate(text,status){
 const {KokoroTTS}=await import('https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js')
 weights??=await fetch(new URL('./mochi-model.json',import.meta.url)).then(r=>r.json())
 engine??=await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'q8',device:'wasm'})
 status('Mochi is practicing your sentence…')
 const {audio}=await engine.generate(text.replace(/\bMochi\b/gi,'Moh-chee'),{voice:'af_heart',speed:.82})
 return convert(audio,weights)
}

