const fs=require('fs');const {PNG}=require('pngjs');
for(const f of process.argv.slice(2)){
  const p=PNG.sync.read(fs.readFileSync(f));
  const W=p.width;
  const orig=Buffer.from(p.data);
  const at=(x,y,c)=>orig[(y*W+x)*4+c];
  const isWarm=(x,y)=>{const r=at(x,y,0),g=at(x,y,1),b=at(x,y,2),a=at(x,y,3);if(a<100)return false;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);return mx<48 && mn<45 && (r-b>=2||r-g>=2);};
  let count=0;
  for(let y=560;y<905;y++){
    for(let x=80;x<640;x++){
      if(!isWarm(x,y))continue;
      let val=null;
      for(let d=1;d<34&&val===null;d++){
        for(const xx of [x-d,x+d]){
          if(xx<0||xx>=W)continue;
          const r=at(xx,y,0),g=at(xx,y,1),b=at(xx,y,2),a=at(xx,y,3);
          if(a>=160 && Math.abs(r-g)<=2 && Math.abs(g-b)<=2 && r>=8 && r<=40){val=r;break;}
        }
      }
      if(val===null)continue;
      const ii=(y*W+x)*4;
      p.data[ii]=val;p.data[ii+1]=val;p.data[ii+2]=Math.min(255,val+1);p.data[ii+3]=255;count++;
    }
  }
  fs.writeFileSync(f,PNG.sync.write(p));
  console.log(f,count);
}