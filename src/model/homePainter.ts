import Backdrop from "./Backdrop3D"
import ModelLayer from "./ModelLayer"
import Contact from "./Contact"
import FloorYarn from "./FloorYarn"
import { roomPainter } from "./portraits"
import MomentStage from "./MomentStage"
import * as sets from "./sets"
import { yarnRoute } from "./curiosity"

export const homePainter = {
  ...roomPainter,
  Backdrop,
  ModelLayer,
  Contact,
  FloorYarn,
  yarnRoute,
  MomentStage,
  sets,
}
