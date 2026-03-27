import User from "../models/User.js";
import { v4 } from "uuid";

export class UserRepository {
  static async FindUserByEmail(email) {
    return await User.findOne({
      where: {
        email,
      },
      attributes: ["id", "name", "email", "password"],
    });
  }

  static async FindUserById(id) {
    return await User.findByPk(id, {
      attributes: ["id", "name", "email", "password"],
    });
  }

  static async CreateUser(data, hash) {
    return await User.create({
      id: v4(),
      ...data,
      password: hash,
    });
  }
}
