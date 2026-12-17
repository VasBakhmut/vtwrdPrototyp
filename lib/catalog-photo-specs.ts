import type { Bay, Design } from './planner-layouts';

// Reviewed against the current product photographs. These are reference layouts,
// not measured cut lists. Drawer caps are separate parts, never extra shelves.
const hanging = (kind:'double'|'long'):Bay => ({kind,shelves:0});
const drawers = (shelves:number):Bay => ({kind:'drawers',shelves});
const shelves = (levels:number[]):Bay => ({kind:'shelves',shelves:levels.length,shelfLevelsMm:[...levels]});
const pantryLevels = [50,350,650,950,1250,1550];
const familyLevels = [350,700,1000,1350];
export const catalogPhotoSpecs:Record<string,Partial<Design>> = {
 'builtin-everyday':{bays:[hanging('double'),drawers(1),hanging('long')]},
 'niche-shoes':{bays:[{kind:'hanging-shoes',shelves:2},drawers(2)]},
 'walkin-straight':{bays:[shelves([100,450,800,1150,1500]),drawers(2),hanging('double')]},
 'walkin-l':{
  bays:[hanging('long'),drawers(2),hanging('long')],
  leftBays:[hanging('double'),drawers(2),hanging('long')],
 },
 'walkin-u':{
  bays:[hanging('double'),drawers(1),hanging('long'),hanging('double')],
  leftBays:[hanging('double'),drawers(1),hanging('long')],
  rightBays:[hanging('double'),drawers(1),hanging('long')],
 },
 'pantry-l':{
  bays:[shelves(pantryLevels),shelves(pantryLevels),shelves(pantryLevels)],
  leftBays:[shelves(pantryLevels),shelves(pantryLevels)],
 },
 'pantry-u':{
  bays:[shelves([150,...familyLevels]),shelves(familyLevels),shelves(familyLevels)],
  leftBays:[shelves([50,350,700,1000,1350,1550]),shelves([50,350,700,1000,1350,1550])],
  rightBays:[shelves([50,350,700,1000,1350,1550]),shelves([50,350,700,1000,1350,1550])],
 },
 'builtin-compact':{bays:[hanging('double'),drawers(1)]},
 'builtin-shared':{bays:[drawers(1),hanging('double'),hanging('double'),drawers(1)]},
 'freestanding-classic':{facade:{mirrorCentre:false,handles:'silver'}},
 'freestanding-black-handles':{facade:{mirrorCentre:false,handles:'black'}},
 'freestanding-mirror':{facade:{mirrorCentre:true,handles:'silver'}},
};
