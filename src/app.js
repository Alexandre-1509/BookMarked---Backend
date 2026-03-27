import express from "express";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";
import bookRoutes from "./routes/bookRoutes.js";
import collectionRoutes from "./routes/collectionRoutes.js";
import fileRouteConfig from "./config/fileRoutes.cjs";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/cover-file", fileRouteConfig);

app.use([userRoutes, bookRoutes, collectionRoutes]);

export default app;
