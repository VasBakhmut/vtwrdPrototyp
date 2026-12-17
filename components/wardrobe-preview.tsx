"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

import { Bay, Wall, bayWidths, boundaryUsesCleat, wallCleats, defaultRun, hasDrawers, railCount, railLevels, drawerFronts, drawerGeometry, uprightDepth, isOpenRoom, shelfLevels, storageStyle, storageTop } from "@/lib/planner-layouts";

export type PreviewProps = { facade?:import('@/lib/planner-layouts').CabinetFacade; captureRef?: {current: (()=>string|null)|null}; buildOutType?:'bulkhead'|'carcass';upperShelves?:number;upperShelfWidth?:number;productView?:boolean; bays: Bay[]; width: number; height: number; depth: number; finish: string; doors: string; showDoors: boolean; shape?: string; wallB?: number; wallC?:number; selected?: number; onSelect?: (index:number,wall:Wall)=>void; view?: string; zoomed?: boolean; thumbnail?: boolean; room?:string; leftBays?:Bay[]; rightBays?:Bay[]; selectedWall?:Wall; depthB?:number; depthC?:number; wallLabels?:Partial<Record<Wall,string>>; focusWall?:Wall|null };

/** Procedural floor: timber planks for rooms, plain concrete for garages. Cached per style; tiny and never disposed. */
const floorCache = new Map<string, THREE.CanvasTexture>();
function floorTexture(style: string) {
  const hit = floorCache.get(style); if (hit) return hit;
  const c = document.createElement("canvas"); c.width = c.height = 512; const g = c.getContext("2d")!;
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  if (style === "garage") {
    g.fillStyle = "#a3a7a4"; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2600; i++) { const v = 140 + Math.floor(rnd() * 50); g.fillStyle = "rgba(" + v + "," + v + "," + (v + 2) + ",.35)"; g.fillRect(rnd() * 512, rnd() * 512, 1 + rnd() * 2, 1 + rnd() * 2); }
  } else {
    const planks = 8, h = 512 / planks, tone = style === "pantry" ? [214, 204, 186] : [178, 152, 120];
    for (let p = 0; p < planks; p++) {
      const shift = (rnd() - .5) * 9, len = 320 + rnd() * 200;
      for (let x = -len; x < 512 + len; x += len) {
        const v = (rnd() - .5) * 6;
        g.fillStyle = "rgb(" + Math.round(tone[0] + shift + v) + "," + Math.round(tone[1] + shift + v) + "," + Math.round(tone[2] + shift + v) + ")"; g.fillRect(x, p * h, len, h);
        g.fillStyle = "rgba(90,70,45,.35)"; g.fillRect(x, p * h, 1.5, h);
      }
      g.fillStyle = "rgba(90,70,45,.28)"; g.fillRect(0, p * h, 512, 1.5);
      for (let k = 0; k < 22; k++) { g.fillStyle = "rgba(110,85,55," + (.05 + rnd() * .08) + ")"; g.fillRect(rnd() * 512, p * h + rnd() * h, 40 + rnd() * 120, 1); }
    }
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; floorCache.set(style, t); return t;
}

export function WardrobePreview(props: PreviewProps) {
  const host = useRef<HTMLDivElement>(null);
  const focusRef = useRef<Wall|null>(props.focusWall??null);
  const labelKey = props.wallLabels ? JSON.stringify(props.wallLabels) : "";
  const gpu=useRef<{renderer:THREE.WebGLRenderer;env:THREE.WebGLRenderTarget;pmrem:THREE.PMREMGenerator}|null>(null);
  useEffect(()=>()=>{const g=gpu.current;if(g){g.env.dispose();g.pmrem.dispose();g.renderer.dispose();g.renderer.forceContextLoss();g.renderer.domElement.remove();gpu.current=null;}},[]);
  const [unavailable,setUnavailable] = useState(false);
  const [visible,setVisible]=useState(!props.thumbnail);
  useEffect(()=>{if(!props.thumbnail){setVisible(true);return;}const el=host.current;if(!el)return;const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{rootMargin:"60px"});observer.observe(el);return ()=>observer.disconnect();},[props.thumbnail]);
  const selection = useRef(props.onSelect);
  const cameraMemory=useRef<{key:string;position:THREE.Vector3;target:THREE.Vector3}|null>(null);
  selection.current = props.onSelect;
  useEffect(() => {
    if (!host.current || !visible) return;
    const el=host.current;
    let renderer: THREE.WebGLRenderer;
    try {
      if(!gpu.current){
        renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:"high-performance",preserveDrawingBuffer:false});
        const environment=new RoomEnvironment(),pmrem=new THREE.PMREMGenerator(renderer);
        const env=pmrem.fromScene(environment,.04);environment.dispose();
        gpu.current={renderer,env,pmrem};
      }
      renderer=gpu.current.renderer;
    }
    catch { setUnavailable(true); return; }
    setUnavailable(false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,props.thumbnail?1:1.5));
    renderer.shadowMap.enabled=!props.thumbnail;
    renderer.shadowMap.type=THREE.PCFShadowMap;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1;
    el.appendChild(renderer.domElement);
    const style=storageStyle(props.room??"Walk-in robe");
    const scene=new THREE.Scene(); scene.background=new THREE.Color(style==="garage"?"#e0e2df":"#e9e6df");
    scene.environment=gpu.current!.env.texture; scene.environmentIntensity=.8;
    const camera=props.view==="Top view"?new THREE.OrthographicCamera(-2,2,2,-2,.01,100):new THREE.PerspectiveCamera(36,1,.01,100);
    const controls=new OrbitControls(camera,renderer.domElement);
    controls.enableDamping=false; controls.enablePan=props.view === "Pan";
    controls.enabled=!props.thumbnail; controls.enableRotate=props.view!=="Top view"; controls.maxPolarAngle=Math.PI*.49;
    controls.minDistance=1.4; controls.maxDistance=15;
    const W=Math.max(.35,props.width/1000), H=Math.max(1.2,props.height/1000), D=Math.max(.3,props.depth/1000), T=.016;
    const shelfD=Math.min(.445,D);
    const materials:THREE.Material[]=[];
    const mat=(color:string,roughness=.6,metalness=0)=>{const m=new THREE.MeshStandardMaterial({color,roughness,metalness});materials.push(m);return m;};
    const board=mat(({"Classic White":"#f5f3ed","Prime Oak":"#bca07a","Walnut":"#71523c","Charcoal":"#40413c"} as Record<string,string>)[props.finish]??"#f5f3ed");
    const wall=mat(style==="garage"?"#c3c6c2":style==="pantry"?"#e0dacb":"#c9bfad"), floor=mat("#ffffff",.7), metal=mat("#a6aaa7",.22,.85), highlight=mat("#778465",.5);
    const handleMaterial=props.facade?.handles==='black'?mat('#242424',.45):metal;
    const mirror=mat("#c6d2d5",.08,.9); mirror.envMapIntensity=1.5; const frame=mat("#4d5254",.35,.8);
    const textures:THREE.Texture[]=[];
    {
      // Mirror doors: a soft diagonal sheen reads as glass; flat grey looked like a plain wall.
      const mc=document.createElement("canvas");mc.width=mc.height=256;const g=mc.getContext("2d")!;
      const gr=g.createLinearGradient(0,0,256,256);[[0,"#b4c4c9"],[.4,"#dce7e9"],[.5,"#f4f8f8"],[.6,"#d2dee1"],[1,"#a8babf"]].forEach(([o,c])=>gr.addColorStop(o as number,c as string));
      g.fillStyle=gr;g.fillRect(0,0,256,256);
      const mt=new THREE.CanvasTexture(mc);mt.colorSpace=THREE.SRGBColorSpace;textures.push(mt);
      mirror.map=mt;mirror.color.set("#ffffff");mirror.metalness=.3;mirror.roughness=.14;mirror.envMapIntensity=.9;
    }
    const boardEdge=new THREE.LineBasicMaterial({color:"#6f6c62",transparent:true,opacity:props.thumbnail?.2:.16});materials.push(boardEdge);
    const hangerWood=mat("#c8903f",.5),skirt=mat("#f1eee7",.55);
    const timber=mat(props.finish==="Walnut"?"#71523c":"#bca07a",.52);
    const grain=new Uint8Array(128*128*4);
    for(let y=0;y<128;y++)for(let x=0;x<128;x++){const index=(y*128+x)*4;const value=205+Math.sin(x*.8+Math.sin(y*.05)*1.5)*13+Math.sin(x*2.7+y*.03)*7;grain[index]=grain[index+1]=grain[index+2]=value;grain[index+3]=255;}
    const grainMap=new THREE.DataTexture(grain,128,128,THREE.RGBAFormat);grainMap.wrapS=grainMap.wrapT=THREE.RepeatWrapping;grainMap.repeat.set(3,1);grainMap.needsUpdate=true;grainMap.colorSpace=THREE.SRGBColorSpace;textures.push(grainMap);timber.map=grainMap;
    if(props.finish==="Prime Oak"||props.finish==="Walnut")board.map=grainMap;
    const group=new THREE.Group();scene.add(group);
    const targets:THREE.Mesh[]=[];
    function box(parent:THREE.Object3D,x:number,y:number,z:number,w:number,h:number,d:number,material:THREE.Material,bay=-1,wallKey:Wall="back") {
      const gw=Math.max(.005,w),gh=Math.max(.005,h),gd=Math.max(.005,d),r=Math.min(.0022,Math.min(gw,gh,gd)/2-.0004);
      const mesh=new THREE.Mesh(r>.0005&&material!==wall&&material!==floor&&material!==board?new RoundedBoxGeometry(gw,gh,gd,2,r):new THREE.BoxGeometry(gw,gh,gd),material);
      mesh.position.set(x,y,z); mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);
      if(material===board)mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry),boardEdge));
      if(bay>=0){mesh.userData.bay=bay;mesh.userData.wall=wallKey;targets.push(mesh);}return mesh;
    }
    function run(parent:THREE.Object3D,bays:Bay[],width:number,wallKey:Wall) {
      // Each wall run has its own clear depth (back = A, left = B, right = C).
      const wd=Math.max(.3,((wallKey==="left"?props.depthB:wallKey==="right"?props.depthC:undefined)??props.depth)/1000),shelfD=Math.min(.445,wd);
      const widths=bayWidths(bays,width*1000).map(w=>Math.max(.15,w/1000));
      let left=-width/2+T;
      const top=storageTop(props.height)/1000,carcass=props.room==='Build-out'&&props.buildOutType==='carcass';
      box(parent,0,top,(carcass?wd:shelfD)/2,width,T,carcass?wd:shelfD,board);
      // Shelf-led construction: recessed supports, with full-depth sides only at cabinets.
      function upright(x:number, neighbours:Bay[], id:number,boundary:number){
        if(!carcass&&boundaryUsesCleat(bays,wallKey,boundary)){
          for(const cleat of wallCleats(neighbours[0],props.room??"Walk-in robe",props.height,wd*1000))
            box(parent,x,(cleat.top+cleat.bottom)/2000,cleat.depth/2000,T,(cleat.top-cleat.bottom)/1000,cleat.depth/1000,board,id,wallKey);
          return;
        }
        const levels=carcass?[.1,top]:[0,top];
        const cuts=[...new Set(levels)];
        for(let j=1;j<cuts.length;j++){
          const bottom=cuts[j-1],top=cuts[j],mid=(bottom+top)/2;
          const d=carcass?wd:uprightDepth(neighbours,props.room??"Walk-in robe",mid*1000,wd*1000)/1000;
          box(parent,x,mid,d/2,T,Math.max(.005,top-bottom),d,board,id,wallKey);
        }
      }
      upright(-width/2+T/2,[bays[0]],0,0);
      bays.forEach((bay,i)=>{
        const w=widths[i],x=left+w/2, id=i;
        if(!props.thumbnail){
          const selected=(props.selectedWall??"back")===wallKey&&props.selected===i;
          const pickMaterial=new THREE.MeshBasicMaterial({color:"#778465",transparent:true,opacity:selected?.12:0,depthWrite:false,side:THREE.DoubleSide});
          materials.push(pickMaterial);
          const pick=new THREE.Mesh(new THREE.PlaneGeometry(w,H-.16),pickMaterial);
          pick.position.set(x,(H-.16)/2,.006);pick.visible=selected;pick.userData.bay=id;pick.userData.wall=wallKey;parent.add(pick);targets.push(pick);
        }
        upright(left+w+T/2,[bay,...(bays[i+1]?[bays[i+1]]:[])],id,i+1);
        if(hasDrawers(bay.kind)) {
          box(parent,x,.07,shelfD/2,w,.12,shelfD,board,id,wallKey);
          for(const front of drawerFronts()) {
            box(parent,x,(front.bottom+front.height/2)/1000,shelfD/2,w-.008,front.height/1000,shelfD-.016,board,id,wallKey);
          }
        }
        if(hasDrawers(bay.kind))box(parent,x,drawerGeometry.cap/1000,shelfD/2,w,T,shelfD,board,id,wallKey);
        for(const level of shelfLevels(bay,props.height)) {
          // Shelf ends meet the inner faces of the continuous cabinet sides.
          box(parent,x,level/1000,shelfD/2,w,T,shelfD,board,id,wallKey);
        }
        if(railCount(bay.kind)>0) {
          const levels=railLevels(bay.kind,props.height).map(mm=>mm/1000);
          levels.forEach(y=>{
            const rail=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,w,16),metal);rail.rotation.z=Math.PI/2;rail.position.set(x,y,Math.min(.265,wd-.04));parent.add(rail);
            for(let k=0;k<Math.min(7,Math.floor(w/.12));k++) {
              const hx=left+.07+k*.11;
              const pts=[new THREE.Vector3(hx,y-.05,.265),new THREE.Vector3(hx,y-.14,.09),new THREE.Vector3(hx,y-.14,.44),new THREE.Vector3(hx,y-.05,.265)];
              const path=new THREE.CurvePath<THREE.Vector3>();for(let q=0;q<3;q++)path.add(new THREE.LineCurve3(pts[q],pts[q+1]));
              const tube=new THREE.Mesh(new THREE.TubeGeometry(path,18,.0034,5,false),hangerWood);tube.castShadow=!props.thumbnail;parent.add(tube);
            }
          });
        }
        const upperCount=H-top>=.4?Math.min(2,props.upperShelves??0):0;
        for(let row=0;row<upperCount;row++){
          const upperY=top+(H-top)*(row+1)/(upperCount+1),upperW=Math.min(w,(props.upperShelfWidth??1000)/1000);
          box(parent,x,upperY,shelfD/2,upperW,T,shelfD,board,id,wallKey);
          box(parent,x,upperY-.045,.012,upperW,.07,.024,board,id,wallKey);
        }
        left+=w+T;
      });
    }
    run(group,props.bays,W,"back");
    if(props.room==="Build-out"){
      const cabinet=props.buildOutType==='carcass',ch=cabinet?storageTop(props.height)/1000:H;
      if(!cabinet){box(group,-W/2-T/2,ch/2,D/2,T,ch,D,board);box(group,W/2+T/2,ch/2,D/2,T,ch,D,board);}
      if(!cabinet)box(group,0,ch+T/2,D/2,W+2*T,T,D,board);
      if(cabinet){box(group,0,.05,D-.07,W,.1,T,board);box(group,0,.1,D/2,W,T,D,board);box(group,0,ch/2,.008,W,ch,.016,board);}
      else box(group,0,H-.075,D,W,.15,T,wall);
    }
    let roomDepth=D+.35;
    if(props.shape && props.shape!=="Straight") {
      roomDepth=Math.max(props.wallB??2400,props.shape==="U-shaped"?(props.wallC??props.wallB??2400):0)/1000;
      const length=(props.wallB??2400)/1000-shelfD;
      const sideBays=defaultRun(props.room??"Walk-in robe",length*1000);
      const left=new THREE.Group();left.rotation.y=Math.PI/2;left.position.set(-W/2,0,shelfD+length/2);group.add(left);run(left,props.leftBays??sideBays,length,"left");
      if(props.shape==="U-shaped") { const rightLength=(props.wallC??props.wallB??2400)/1000-shelfD; const right=new THREE.Group();right.rotation.y=-Math.PI/2;right.position.set(W/2,0,shelfD+rightLength/2);group.add(right);run(right,props.rightBays??defaultRun(props.room??"Walk-in robe",rightLength*1000),rightLength,"right"); }
    }
    const ft=floorTexture(style);ft.repeat.set((W+1)/1.6,(roomDepth+2)/1.6);floor.map=ft;
    box(scene,0,-.045,roomDepth/2,W+1,.08,roomDepth+2,floor);
    box(scene,0,.045,.004,W+.2,.09,.016,skirt).castShadow=false;
    box(scene,0,H/2,-.055,W+.2,H+.2,.1,wall).castShadow=false;
    if(!props.thumbnail) {
      // Cutaway walls keep side runs visible while retaining the room footprint.
      const wallH=.12;
      box(scene,-W/2-.055,wallH/2,roomDepth/2,.1,wallH,roomDepth,wall).castShadow=false;
      box(scene,W/2+.055,wallH/2,roomDepth/2,.1,wallH,roomDepth,wall).castShadow=false;
    }
    if(props.showDoors && !isOpenRoom(props.room??"") && props.doors!=="Open wardrobe") {
      const hinged=props.doors==="Hinged";
      const hingedWidths=bayWidths(props.bays,props.width).map(w=>(w+16)/1000);
      const n=hinged?props.bays.length:W<=2.4?2:Math.max(3,Math.ceil(W/1.18));
      let doorLeft=-W/2+.008;
      for(let i=0;i<n;i++) {
        const pw=hinged?hingedWidths[i]:(W+.02*(n-1))/n, x=hinged?doorLeft+pw/2:-W/2+pw/2+i*(pw-.02),z=(props.room==="Build-out"?D+.02:D+.1)+(hinged?0:(i%2)*.025);
        if(hinged){if(pw>.6001||props.room!=='Build-out'||props.buildOutType!=='carcass')continue;const dh=storageTop(props.height)/1000-.1;box(group,x,.1+dh/2,z,pw-.003,dh-.003,.02,props.facade?.mirrorCentre&&i===Math.floor(n/2)?mirror:board);box(group,i===n-1?x-pw/2+.055:x+pw/2-.055,.1+dh/2,z+.025,.015,.18,.025,handleMaterial);doorLeft+=pw;continue;}
        box(group,x,H/2,z,pw-.02,H-.04,.02,props.doors==="Mirrored sliding"?mirror:props.doors==="Timber-look sliding"?timber:board);
        box(group,x,H-.01,z,pw,.02,.04,frame);box(group,x,.01,z,pw,.02,.04,frame);
        box(group,x-pw/2+.009,H/2,z,.018,H,.04,frame);box(group,x+pw/2-.009,H/2,z,.018,H,.04,frame);
      }
    }
    scene.add(new THREE.HemisphereLight(0xffffff,0xb09c80,.9));
    const sun=new THREE.DirectionalLight(0xfff1dc,1.55);sun.position.set(-3,6,5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-7;sun.shadow.camera.right=7;sun.shadow.camera.top=7;sun.shadow.camera.bottom=-7;sun.shadow.normalBias=.003;sun.shadow.radius=5;sun.shadow.bias=-.0004;scene.add(sun);const fill=new THREE.DirectionalLight(0xfff8ee,.45);fill.position.set(4,3,6);scene.add(fill);
    const focus=new THREE.Vector3(0,props.view==="Top view"?0:H*.48,props.view==="Top view"?roomDepth*.5:roomDepth*.3);
    const cameraKey=[props.room,props.shape,props.width,props.wallB,props.wallC,props.height,props.depth,props.depthB,props.depthC,props.view,props.zoomed,props.productView].join("|");
    let positioned=false;
    // Wall tags (A / B / C): HTML pills pinned above each wall run, re-projected after every render so they follow the camera.
    const tags:{el:HTMLElement;pos:THREE.Vector3}[]=[];
    if(!props.thumbnail&&props.wallLabels){
      const addTag=(key:Wall,pos:THREE.Vector3)=>{const text=props.wallLabels?.[key];if(!text)return;const t=document.createElement("div");t.className="wall-tag"+(focusRef.current===key?" hl":"");t.dataset.wall=key;t.textContent=text;el.appendChild(t);tags.push({el:t,pos});};
      addTag("back",new THREE.Vector3(0,H+.2,0));
      if(props.shape&&props.shape!=="Straight"){
        addTag("left",new THREE.Vector3(-W/2,H+.2,(props.wallB??2400)/2000));
        if(props.shape==="U-shaped")addTag("right",new THREE.Vector3(W/2,H+.2,(props.wallC??props.wallB??2400)/2000));
      }
    }
    const tagPoint=new THREE.Vector3();
    const placeTags=()=>{if(!tags.length)return;const w=el.clientWidth,h=el.clientHeight;for(const t of tags){tagPoint.copy(t.pos).project(camera);const show=tagPoint.z>-1&&tagPoint.z<1;t.el.style.display=show?"":"none";if(show)t.el.style.transform=`translate(-50%,-50%) translate(${Math.round((tagPoint.x*.5+.5)*w)}px,${Math.round((-tagPoint.y*.5+.5)*h)}px)`;}};
    const draw=()=>{renderer.render(scene,camera);placeTags();};
    if(props.captureRef)props.captureRef.current=()=>{
      try {
        draw();
        const copy=document.createElement('canvas'),source=renderer.domElement;
        const ratio=Math.min(1,1200/source.width);copy.width=Math.round(source.width*ratio);copy.height=Math.round(source.height*ratio);
        copy.getContext('2d')!.drawImage(source,0,0,copy.width,copy.height);
        return copy.toDataURL('image/jpeg',.82);
      } catch {return null;}
    };
    function resize(){
      const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;
      const aspect=w/h;
      renderer.setSize(w,h);
      if(camera instanceof THREE.OrthographicCamera){
        const half=Math.max((W+.4)/aspect,roomDepth+.4)/2*(props.zoomed?.85:1);
        camera.left=-half*aspect;camera.right=half*aspect;camera.top=half;camera.bottom=-half;
      }else camera.aspect=aspect;
      camera.updateProjectionMatrix();
      if(!positioned){
        if(!props.thumbnail&&cameraMemory.current?.key===cameraKey){camera.position.copy(cameraMemory.current.position);controls.target.copy(cameraMemory.current.target);}
        else{
          const dist=(props.productView?Math.max(H,W/aspect,roomDepth)*2.5:Math.max(H,(W+.5)/aspect,roomDepth*1.1)*1.85)*(props.zoomed?.78:1);controls.target.copy(focus);
          if(props.view==="Top view")camera.position.set(0,H+5,focus.z+.001);
          else if(props.view==="Front view")camera.position.set(0,H*.48,roomDepth+dist);
          else camera.position.set(W*(props.productView?.5:.2),H*(props.productView?1.4:1.2),roomDepth+dist*.84);
        }
        camera.lookAt(controls.target);positioned=true;
      }
      controls.update();draw();
    }
    const observer=new ResizeObserver(resize);observer.observe(el);resize();
    const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();let downX=0,downY=0;
    const down=(event:PointerEvent)=>{downX=event.clientX;downY=event.clientY;};
    const click=(event:PointerEvent)=>{if(props.showDoors&&!isOpenRoom(props.room??"")&&props.doors!=="Open wardrobe")return;if(Math.hypot(event.clientX-downX,event.clientY-downY)>5)return;const r=renderer.domElement.getBoundingClientRect();pointer.set((event.clientX-r.left)/r.width*2-1,-(event.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(targets,false)[0];if(hit){const {bay,wall}=hit.object.userData;if(Number.isInteger(bay)&&bay>=0&&["back","left","right"].includes(wall))selection.current?.(bay,wall);}};
    renderer.domElement.addEventListener("pointerdown",down);renderer.domElement.addEventListener("pointerup",click);
    // OrbitControls emits change during interaction; no perpetual idle GPU loop.
    controls.update();draw();
    const redraw=()=>draw();controls.addEventListener("change",redraw);
    return ()=>{if(props.captureRef)props.captureRef.current=null;if(!props.thumbnail)cameraMemory.current={key:cameraKey,position:camera.position.clone(),target:controls.target.clone()};observer.disconnect();controls.removeEventListener("change",redraw);tags.forEach((t)=>t.el.remove());controls.dispose();renderer.domElement.removeEventListener("pointerdown",down);renderer.domElement.removeEventListener("pointerup",click);scene.traverse(o=>{if(o instanceof THREE.Mesh || o instanceof THREE.Line)o.geometry.dispose();});materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());sun.shadow.map?.dispose();};
  },[visible,props.facade,props.buildOutType,props.upperShelves,props.upperShelfWidth,props.productView,props.bays,props.width,props.height,props.depth,props.depthB,props.depthC,props.finish,props.doors,props.showDoors,props.shape,props.wallB,props.wallC,props.selected,props.view,props.zoomed,props.thumbnail,props.room,props.leftBays,props.rightBays,props.selectedWall,labelKey]);
  useEffect(()=>{focusRef.current=props.focusWall??null;host.current?.querySelectorAll<HTMLElement>(".wall-tag").forEach((n)=>n.classList.toggle("hl",n.dataset.wall===props.focusWall));},[props.focusWall]);
  return <div ref={host} className={props.thumbnail?"wardrobe-render wardrobe-thumbnail":"wardrobe-render"} role="img" aria-label={`Interactive ${props.shape??"Straight"} wardrobe with ${props.bays.length} sections in ${props.finish}`}>{unavailable&&<p className="render-unavailable">The 3D preview needs WebGL. You can still choose and save your layout below.</p>}</div>;
}
