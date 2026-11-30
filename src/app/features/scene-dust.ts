import { BufferGeometry, Float32BufferAttribute, Points, PointsMaterial, Scene, PerspectiveCamera, WebGLRenderer } from 'three';

export function mountDust(stage: HTMLElement, signal: AbortSignal, running: () => boolean) {
  const canvas = stage.querySelector<HTMLCanvasElement>('canvas')!;
  let renderer: WebGLRenderer;
  try {renderer = new WebGLRenderer({canvas, alpha:true, antialias:false})} catch {return}
  const scene = new Scene(), camera = new PerspectiveCamera(45,1,.1,15);
  camera.position.z = 4;
  const geometry = new BufferGeometry();
  geometry.setAttribute('position',new Float32BufferAttribute(Array.from({length:150},()=>Math.random()*7-3.5),3));
  const material = new PointsMaterial({color:0xf6d39c,size:.008,opacity:.65,transparent:true});
  const dust = new Points(geometry,material);scene.add(dust);
  const resize = new ResizeObserver(() => {
    camera.aspect=canvas.clientWidth/Math.max(1,canvas.clientHeight);camera.updateProjectionMatrix();
    renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
  });
  resize.observe(canvas);
  renderer.setAnimationLoop(() => {
    if(document.hidden || !running() || stage.getBoundingClientRect().bottom<=0)return;
    dust.rotation.z+=.00015;renderer.render(scene,camera);
  });
  signal.addEventListener('abort',()=>{resize.disconnect();renderer.setAnimationLoop(null);geometry.dispose();material.dispose();renderer.dispose();renderer.forceContextLoss()},{once:true});
}
