// Qurilmaning o'zida bolani fondan ajratish (MediaPipe, rasm serverga ketmaydi)
const V='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
const MODEL='https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite';
let seg=null;
export async function init(){if(seg)return seg;const {FilesetResolver,ImageSegmenter}=await import(V+'/vision_bundle.mjs');const fs=await FilesetResolver.forVisionTasks(V+'/wasm');
 seg=await ImageSegmenter.createFromOptions(fs,{baseOptions:{modelAssetPath:MODEL,delegate:'CPU'},runningMode:'IMAGE',outputCategoryMask:false,outputConfidenceMasks:true});return seg}
export async function cutout(img){const s=await init();const W=img.naturalWidth||img.width,H=img.naturalHeight||img.height;
 const r=s.segment(img);const ms=r.confidenceMasks;const m=ms[0];const inv=ms.length>1;const mw=m.width,mh=m.height,a=m.getAsFloat32Array();const mc=document.createElement('canvas');mc.width=mw;mc.height=mh;const mx=mc.getContext('2d'),id=mx.createImageData(mw,mh);
 for(let i=0;i<a.length;i++){let v=inv?1-a[i]:a[i];v=Math.min(1,Math.max(0,(v-.35)/.3));id.data[i*4+3]=v*255}
 mx.putImageData(id,0,0);ms.forEach(q=>q.close());
 const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(img,0,0,W,H);x.globalCompositeOperation='destination-in';x.filter='blur('+Math.max(1,W/400)+'px)';x.drawImage(mc,0,0,W,H);x.filter='none';x.globalCompositeOperation='source-over';
 const d=x.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0,n=0;for(let y=0;y<H;y+=4)for(let xx=0;xx<W;xx+=4){if(d[(y*W+xx)*4+3]>128){n++;if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(y<y0)y0=y;if(y>y1)y1=y}}
 return {c,box:n?[x0,y0,x1-x0+1,y1-y0+1]:null,cover:n*16/(W*H)}}
