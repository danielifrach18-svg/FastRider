import { Router } from "express";
import { getAreas, getVenues } from "../controllers/parkController";

const router = Router();

router.get("/areas", getAreas);
router.get("/venues", getVenues);

export default router;
