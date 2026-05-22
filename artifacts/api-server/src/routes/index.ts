import { Router, type IRouter } from "express";
import healthRouter from "./health";
import leadsRouter from "./leads";
import newsletterRouter from "./newsletter";
import adminRouter from "./admin";
import authRouter from "./auth";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(leadsRouter);
router.use(newsletterRouter);
router.use(adminRouter);

export default router;
