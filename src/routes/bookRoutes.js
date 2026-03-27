import { Router } from "express";
import BookController from "../app/controllers/BookController.js";
import multer from "multer";
import multerConfig from "../config/multer.cjs";

const upload = multer(multerConfig);

const routes = new Router();

routes.post("/books", upload.single("file"), BookController.store);
routes.get("/books", BookController.index);
routes.delete("/books/:id", BookController.delete);

export default routes;
