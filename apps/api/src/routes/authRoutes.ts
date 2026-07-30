import { Router } from "express";
import { signup, signin, getMe } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router: Router = Router();

router.post("/signup", signup);
router.post("/signin", signin);
router.get("/me", protect, getMe);

export default router;
