import { UserRepository } from "../repositories/UserRepository.js";
import bcrypt from "bcrypt";

class UserService {
  async register(data) {
    const userExist = await UserRepository.FindUserByEmail(data.email);

    if (userExist) {
      throw new Error("E-mail já cadastrado");
    }

    const hash = await bcrypt.hash(data.password, 10);

    const user = await UserRepository.CreateUser(data, hash);

    return user;
  }

  async updateUser(userId, data) {
    const user = await UserRepository.FindUserById(userId);

    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    const payload = { ...data };

    if (payload.password) {
      const hash = await bcrypt.hash(payload.password, 10);
      payload.password = hash;
    }

    user.update(payload);

    return user;
  }

  async deleteUser(userId) {
    const user = await UserRepository.FindUserById(userId);

    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    user.destroy();

    return user;
  }
}

export default new UserService();
