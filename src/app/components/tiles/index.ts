import DarkGrass from "./DarkGrass";
import Grass from "./Grass";
import GrassStone from "./GrassStone";
import GrassTree from "./GrassTree";
import Sand from "./Sand";

const tileComponents = {
  DarkGrass1: DarkGrass.DarkGrass1,
  DarkGrass2: DarkGrass.DarkGrass2,
  DarkGrass3: DarkGrass.DarkGrass3,

  Grass1: Grass.Grass1,
  Grass2: Grass.Grass2,
  Grass3: Grass.Grass3,
  Grass4: Grass.Grass4,

  GrassStone1: GrassStone.GrassStone1,
  GrassStone2: GrassStone.GrassStone2,
  GrassStone3: GrassStone.GrassStone3,
  GrassStone4: GrassStone.GrassStone4,

  GrassTree1: GrassTree.GrassTree1,
  GrassTree2: GrassTree.GrassTree2,

  Sand1: Sand.Sand1,
  Sand2: Sand.Sand2,
} as const;

export type TileId = keyof typeof tileComponents;
export default tileComponents;
