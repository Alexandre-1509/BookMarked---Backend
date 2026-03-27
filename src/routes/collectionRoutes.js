import { Router } from "express";
import CollectionController from "../app/controllers/CollectionController.js";
import CollectionBookController from "../app/controllers/CollectionBookController.js";

const routes = new Router();

routes.post("/collections", CollectionController.store);
routes.get("/collections", CollectionController.index);
routes.put("/collections/:id", CollectionController.update);
routes.delete("/collections/:id", CollectionController.delete);

routes.post("/collections/books", CollectionBookController.store);

export default routes;
