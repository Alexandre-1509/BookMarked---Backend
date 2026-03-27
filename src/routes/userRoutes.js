import { Router } from "express";
import UserController from "../app/controllers/UserController.js";
import SessionController from "../app/controllers/SessionController.js";
import authMiddleware from "../middlewares/auth.js";
import {
  registerUserSchema,
  loginSchema,
  updateUserSchema,
} from "../middlewares/validators/userValidators.js";
import validate from "../middlewares/validate.js";

const routes = new Router();

routes.post("/users", validate(registerUserSchema), UserController.store);
routes.post("/login", validate(loginSchema), SessionController.store);

routes.use(authMiddleware);
routes.put("/users", validate(updateUserSchema), UserController.update);
routes.delete("/users", UserController.delete);

export default routes;
