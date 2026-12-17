// Rebuild full sprites from v37 clean art.
// Head pixel-identical. Shoulders widened a little, taper back to 1.0 by the hands so hands/waist stay natural.
const fs=require('fs');const path=require('path');const {PNG}=require('pngjs');
function load(p){return PNG.sync.read(fs.readFileSync(p));}
function smooth(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);}
function sample(png,x,y){ // bilinear, premultiplied
  if(x<0||y<0||x>png.width-1||y>png.height-1) return [0,0,0,0];
  const x0=Math.floor(x),y0=Math.floor(y),x1=Math.min(x0+1,png.width-1),y1=Math.min(y0+1,png.height-1);
  const fx=x-x0,fy=y-y0;
  function px(xx,yy){const i=(yy*png.width+xx)*4;const a=png.data[i+3]/255;return [png.data[i]*a,png.data[i+1]*a,png.data[i+2]*a,a];}
  const p00=px(x0,y0),p10=px(x1,y0),p01=px(x0,y1),p11=px(x1,y1);
  const w=[(1-fx)*(1-fy),fx*(1-fy),(1-fx)*fy,fx*fy];
  let r=p00[0]*w[0]+p10[0]*w[1]+p01[0]*w[2]+p11[0]*w[3];
  let g=p00[1]*w[0]+p10[1]*w[1]+p01[1]*w[2]+p11[1]*w[3];
  let b=p00[2]*w[0]+p10[2]*w[1]+p01[2]*w[2]+p11[2]*w[3];
  let a=p00[3]*w[0]+p10[3]*w[1]+p01[3]*w[2]+p11[3]*w[3];
  if(a<=0) return [0,0,0,0];
  return [r/a,g/a,b/a,a*255];
}
function defringe(png){
  const W=png.width,H=png.height,orig=Buffer.from(png.data);
  const at=(x,y,c)=>orig[(y*W+x)*4+c];
  const isWarm=(x,y)=>{const r=at(x,y,0),g=at(x,y,1),b=at(x,y,2),a=at(x,y,3);if(a<100)return false;const mx=Math.max(r,g,b);return mx<40 && r-b>=10 && r-g>=6;};
  let n=0;
  for(let y=395;y<1060;y++){
    for(let x=40;x<W-40;x++){
      if(!isWarm(x,y))continue;
      let val=null;
      for(let d=1;d<26&&val===null;d++){
        for(const xx of [x-d,x+d]){
          if(xx<0||xx>=W)continue;
          const r=at(xx,y,0),g=at(xx,y,1),b=at(xx,y,2),a=at(xx,y,3);
          if(a>=160 && Math.max(r,g,b)-Math.min(r,g,b)<=3 && r>=12 && r<=30){val=r;break;}
        }
      }
      if(val===null)continue;
      const ii=(y*W+x)*4;
      png.data[ii]=val;png.data[ii+1]=val;png.data[ii+2]=Math.min(255,val+1);png.data[ii+3]=255;n++;
    }
  }
  return n;
}
const plan={
  woojin:{k:1.12,y0:380,ym:540,y1:960},
  father:{k:1.12,y0:380,ym:540,y1:960},
  seoyeon:{k:1.06,y0:400,ym:540,y1:920},
  seoah:{k:1.06,y0:400,ym:540,y1:920}
};
function key(n){for(const k of Object.keys(plan)) if(n.startsWith(k)) return k;}
const srcdir=process.argv[2], outdir=process.argv[3];
const NEWW=700,NEWH=1836;
fs.mkdirSync(outdir,{recursive:true});
for(const f of fs.readdirSync(srcdir).filter(f=>f.endsWith('_full.png'))){
  const kk=key(f);if(!kk){console.log('skip',f);continue;}
  const src=load(path.join(srcdir,f));
  let cleaned=0;
  if(kk==='woojin'){cleaned=defringe(src);}
  const p=plan[kk];
  const out=new PNG({width:NEWW,height:NEWH});
  const scx=274, dcx=NEWW/2;
  for(let y=0;y<src.height;y++){
    let w=0;if(y>p.y0&&y<=p.ym)w=smooth((y-p.y0)/(p.ym-p.y0));else if(y>p.ym&&y<p.y1)w=smooth((p.y1-y)/(p.y1-p.ym));const k=1+(p.k-1)*w;
    for(let x=0;x<NEWW;x++){
      let o;
      if(k===1){
        const sx=x-(dcx-scx);
        if(sx>=0&&sx<src.width){const i=(y*src.width+sx)*4;o=[src.data[i],src.data[i+1],src.data[i+2],src.data[i+3]];}else o=[0,0,0,0];
      }else{
        o=sample(src,scx+(x-dcx)/k,y);
      }
      const j=(y*NEWW+x)*4;
      out.data[j]=Math.round(o[0]);out.data[j+1]=Math.round(o[1]);out.data[j+2]=Math.round(o[2]);out.data[j+3]=Math.round(o[3]);
    }
  }
  fs.writeFileSync(path.join(outdir,f),PNG.sync.write(out));
  console.log('done',f,'k',p.k,'defringe',cleaned);
}