import { UserRepository } from "../repositories/UserRepository.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const ErrorMessage = "Usuário ou senha incorreto";

class SessionService {
  async login(email, password) {
    const user = await UserRepository.FindUserByEmail(email);

    if (!user) {
      throw new Error(ErrorMessage);
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      throw new Error(ErrorMessage);
    }

    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      },
    );

    return { user, token };
  }
}

export default new SessionService();
