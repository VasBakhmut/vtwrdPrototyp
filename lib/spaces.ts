// One collection shared by the home page and the Services index.
// Each entry: title, image, service slug, alt text. When a picture is replaced, change the file name (space-<room>-vN.webp) and the alt text together.
export const spaces = [
 ['Bedroom','/images/hero-wardrobe-v2.webp','built-in-wardrobes','Bedroom storage'],
 ['Walk-in','/images/space-walkin-v3.webp','walk-in-wardrobes','Walk-in wardrobe with oak-look open shelving on three walls, double hanging rails, three drawers, wire baskets and a window'],
 ['Kids’ room','/images/space-kids-v3.webp','kids-wardrobes','Child’s bedroom with a white built-in wardrobe, oak-look open shelves for books and toys, a hanging rail and six drawers'],
 ['Hallway & linen','/images/space-hallway-v2.webp','linen-cupboards','Hallway & linen storage'],
 ['Garage','/images/space-garage-v3.webp','garage-storage','White garage cabinets with a built-in workbench, drawers, slatwall tool wall, open shelves and wall-hung bikes'],
 ['Pantry','/images/space-pantry-v2.webp','walk-in-pantries','Pantry storage'],
 ['Niche','/images/space-niche-v2.webp','wardrobe-interiors','Niche storage'],
 ['Custom dressing tables','/images/space-dressing-v2.webp','dressing-tables-bedroom-cabinetry','Custom dressing tables storage'],
] as const;
