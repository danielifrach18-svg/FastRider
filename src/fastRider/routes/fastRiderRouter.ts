import { Router } from "express";
import { requireAuth } from "../../middlewares/auth";
import { createBooking } from "../controllers/fastRiderController";

const router = Router();

router.post("/book", requireAuth, createBooking);

export default router;
