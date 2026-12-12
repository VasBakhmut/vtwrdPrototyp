/** Approved facade concepts. No supplier rates belong in this browser module. */
export const freestandingVariants = [
  {id:'freestanding-classic',name:'Classic three-door cabinet',facade:'Plain white hinged doors · silver handles',image:'/images/layouts/freestanding-1800-three-hinged-preview.webp'},
  {id:'freestanding-black-handles',name:'White cabinet · black handles',facade:'Plain white hinged doors · black handles',image:'/images/layouts/freestanding-1800-black-handles-preview.webp'},
  {id:'freestanding-mirror',name:'Three-door cabinet · centre mirror',facade:'Two white hinged doors · mirrored centre door',image:'/images/layouts/freestanding-1800-mirror-centre-preview.webp'},
] as const;
export const findFreestandingVariant=(id:string)=>freestandingVariants.find(v=>v.id===id);
