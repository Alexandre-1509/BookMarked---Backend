import { Sequelize } from "sequelize";
import dbConfig from "../config/database.cjs";
import User from "../app/models/User.js";
import Book from "../app/models/Book.js";
import Collection from "../app/models/Collection.js";
import mongoose from "mongoose";

const models = [User, Book, Collection];
const mongoURI = process.env.MONGO_URL;
class Database {
  constructor() {
    this.init();
    this.mongo();
  }

  init() {
    this.connection = new Sequelize(dbConfig);
    models
      .map((model) => model.init(this.connection))
      .map(
        (model) => model.associate && model.associate(this.connection.models),
      );
  }

  mongo() {
    mongoose
      .connect(mongoURI)
      .then(() => console.log("MongoDB Up"))
      .catch((err) => console.error("Erro ao conectar ao MongoDB: ", err));
  }
}

export default new Database();
