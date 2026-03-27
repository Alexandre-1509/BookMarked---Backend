import { Router } from "express";
import CollectionController from "../app/controllers/CollectionController.js";
import CollectionBookController from "../app/controllers/CollectionBookController.js";

import {
  registerCollectionSchema,
  updateCollectionSchema,
} from "../middlewares/validators/collectionValidators.js";
import validate from "../middlewares/validate.js";

const routes = new Router();

routes.post(
  "/collections",
  validate(registerCollectionSchema),
  CollectionController.store,
);
routes.get("/collections", CollectionController.index);
routes.put(
  "/collections/:id",
  validate(updateCollectionSchema),
  CollectionController.update,
);
routes.delete("/collections/:id", CollectionController.delete);

routes.post("/collections/books", CollectionBookController.store);

export default routes;
