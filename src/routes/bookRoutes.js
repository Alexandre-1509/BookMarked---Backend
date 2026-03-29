import { Router } from "express";
import BookController from "../app/controllers/BookController.js";
import multer from "multer";
import multerConfig from "../config/multer.cjs";

import { registerBookSchema } from "../middlewares/validators/booksValidators.js";
import validate from "../middlewares/validate.js";

const upload = multer(multerConfig);

const routes = new Router();

routes.post(
  "/books",
  upload.single("file"),
  validate(registerBookSchema),
  BookController.store,
);
routes.get("/books", BookController.index);
routes.delete("/books/:id", BookController.delete);

routes.post("/books/:id", BookController.sendFeedBack);
routes.get("/books/:id/feedbacks", BookController.showFeedBacks);

export default routes;
