const fs=require('fs');const path=require('path');const {PNG}=require('pngjs');
function load(p){return PNG.sync.read(fs.readFileSync(p));}
function sample(png,x,y){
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
function build(srcFile,outFile,k,y0,y1,neww,newh){
  const src=load(srcFile);const out=new PNG({width:neww,height:newh});
  const scx=274, dcx=neww/2;
  for(let y=0;y<src.height;y++){
    let t=y<=y0?0:y>=y1?1:(y-y0)/(y1-y0);
    t=t*t*(3-2*t);
    for(let x=0;x<neww;x++){
      let o=[0,0,0,0];
      if(t<1){
        const sx=x-(dcx-scx);
        if(sx>=0&&sx<src.width){const i=(y*src.width+sx)*4;o=[src.data[i],src.data[i+1],src.data[i+2],src.data[i+3]];}
      }
      if(t>0){
        const sxw=scx+(x-dcx)/k;
        const s=sample(src,sxw,y);
        if(t>=1) o=s; else o=[o[0]*(1-t)+s[0]*t,o[1]*(1-t)+s[1]*t,o[2]*(1-t)+s[2]*t,o[3]*(1-t)+s[3]*t];
      }
      const j=(y*neww+x)*4;
      out.data[j]=Math.round(o[0]);out.data[j+1]=Math.round(o[1]);out.data[j+2]=Math.round(o[2]);out.data[j+3]=Math.round(o[3]);
    }
  }
  fs.writeFileSync(outFile,PNG.sync.write(out));
}
const plan={woojin:{k:1.26,y0:300,y1:360},father:{k:1.26,y0:300,y1:360},seoyeon:{k:1.18,y0:360,y1:420},seoah:{k:1.18,y0:360,y1:420}};
function key(n){for(const k of Object.keys(plan)) if(n.startsWith(k)) return k;}
const srcdir=process.argv[2], outdir=process.argv[3];
const NEWW=700,NEWH=1836;
fs.mkdirSync(outdir,{recursive:true});
for(const f of fs.readdirSync(srcdir).filter(f=>f.endsWith('_full.png'))){
  const k=key(f);if(!k){console.log('skip',f);continue;}
  const p=plan[f.startsWith('father')?'father':k];
  build(path.join(srcdir,f),path.join(outdir,f),p.k,p.y0,p.y1,NEWW,NEWH);
  console.log('done',f,p.k);
}