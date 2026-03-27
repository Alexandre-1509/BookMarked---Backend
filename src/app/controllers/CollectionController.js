import CollectionService from "../services/CollectionService.js";

class CollectionController {
  async store(req, res) {
    try {
      const userId = req.userId;
      const data = req.body;

      const collection = await CollectionService.registerCollection(
        data,
        userId,
      );

      return res.status(201).json(collection);
    } catch (error) {
      return res.status(409).json({ error: error.message });
    }
  }
  async index(req, res) {
    try {
      const userId = req.userId;

      const collections = await CollectionService.findAllCollections(userId);

      return res.status(200).json(collections);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }
  async update(req, res) {
    try {
      const userId = req.userId;
      const collectionId = req.params.id;
      const data = req.body;

      const collection = await CollectionService.updateCollection(
        userId,
        collectionId,
        data,
      );

      return res.status(200).json(collection);
    } catch (error) {
      return res.status(404).json({ error: error.message });
    }
  }
  async delete(req, res) {
    try {
      const userId = req.userId;
      const collectionId = req.params.id;

      const collection = await CollectionService.deleteCollection(
        userId,
        collectionId,
      );

      return res.status(200).json(collection);
    } catch (error) {
      return res.status(404).json({ error: error.message });
    }
  }
}

export default new CollectionController();
