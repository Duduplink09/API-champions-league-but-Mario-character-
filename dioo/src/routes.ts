import {Router} from "express";
import * as PlayerController from "./controllers/player-controller";
import * as ClubsController from "./controllers/clubs-controller"
const router = Router();

router.get("/players", PlayerController.getPlayer);
router.post("/players", PlayerController.postPlayer)
router.delete("/players/:id", PlayerController.deletePlayer)
router.patch("/players/:id", PlayerController.updatePlayer)

router.get("/players/:id", PlayerController.getPlayerByid);

router.get("/clubs, ClubsController.getClubs");

export default router