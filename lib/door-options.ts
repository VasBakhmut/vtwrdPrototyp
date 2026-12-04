// Ids are stable (used in URLs and quote links). `panels` is the default number of doors; the real count follows the opening width.
export const doorOptions = [
  {id:'mirror-sliding-doors',name:'Mirror Sliding Door Set',panels:2,finish:'Mirror',image:'/images/doors/two-mirror.webp',description:'Framed full-length mirror doors for a built-in wardrobe, without hinged-door swing space.'},
  {id:'white-sliding-doors',name:'White Sliding Door Set',panels:2,finish:'White',image:'/images/doors/two-white.webp',description:'Framed white vinyl doors that keep the wardrobe visually quiet and the storage out of sight.'},
  {id:'frameless-mirror-sliding-doors',name:'Frameless Mirror Sliding Door Set',panels:2,finish:'Frameless mirror',image:'/images/doors/frameless-mirror.webp',description:'Full-length frameless mirror panels for a cleaner wardrobe frontage, with a top and bottom sliding track.'},
];
export function findDoorOption(id:string){return doorOptions.find(option=>option.id===id);}
