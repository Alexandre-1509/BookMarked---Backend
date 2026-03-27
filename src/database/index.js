import { Sequelize } from "sequelize";
import dbConfig from "../config/database.cjs";
import User from "../app/models/User.js";
import Book from "../app/models/Book.js";
import Collection from "../app/models/Collection.js";

const models = [User, Book, Collection];

class Database {
  constructor() {
    this.init();
  }

  init() {
    this.connection = new Sequelize(dbConfig);
    models
      .map((model) => model.init(this.connection))
      .map(
        (model) => model.associate && model.associate(this.connection.models),
      );
  }
}

export default new Database();
