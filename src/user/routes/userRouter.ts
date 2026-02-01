import { Router } from "express";
import { verify, register } from "../controllers/userController";
import { registerSchema, verifySchema } from "../utils/userValidator";
import { validate } from "../../middlewares/validate";

const router = Router();

router.post("/register", validate(registerSchema), register);
router.post("/verify", validate(verifySchema), verify);

export default router;
