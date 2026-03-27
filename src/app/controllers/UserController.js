import UserService from "../services/UserService.js";

class UserController {
  async store(req, res) {
    try {
      const data = req.body;

      const user = await UserService.register(data);

      return res.status(201).json(user);
    } catch (error) {
      return res.status(409).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const userId = req.userId;
      const data = req.body;

      const user = await UserService.updateUser(userId, data);

      return res.status(200).json(user);
    } catch (error) {
      return res.status(404).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const userId = req.userId;

      const user = await UserService.deleteUser(userId);

      return res.status(200).json(user);
    } catch (error) {
      return res.status(404).json({ error: error.message });
    }
  }
}

export default new UserController();
