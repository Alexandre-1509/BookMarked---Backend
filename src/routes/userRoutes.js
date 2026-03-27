import { Router } from "express";
import UserController from "../app/controllers/UserController.js";
import SessionController from "../app/controllers/SessionController.js";
import authMiddleware from "../middlewares/auth.js";

const routes = new Router();

routes.post("/users", UserController.store);
routes.post("/login", SessionController.store);

routes.use(authMiddleware);
routes.put("/users", UserController.update);
routes.delete("/users", UserController.delete);

export default routes;
