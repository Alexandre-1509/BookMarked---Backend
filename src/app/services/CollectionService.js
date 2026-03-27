import { CollectionRepository } from "../repositories/CollectionRepository.js";

class CollectionService {
  async registerCollection(data, userId) {
    const collectionAlreadyExist =
      await CollectionRepository.FindCollectionByName(data.name);

    if (collectionAlreadyExist) {
      throw new Error("Você já tem uma coleção cadastrada com esse nome");
    }

    const collection = await CollectionRepository.CreateCollection(
      data,
      userId,
    );

    return collection;
  }

  async findAllCollections(userId) {
    const collections = await CollectionRepository.FindAllCollections(userId);

    console.log(collections.prototype);

    if (!collections || collections.length < 1) {
      throw new Error("Coleções não encontradas");
    }

    return collections;
  }

  async updateCollection(userId, collectionId, data) {
    const collection =
      await CollectionRepository.FindCollectionById(collectionId);
    if (!collection || collection.user_id !== userId) {
      throw new Error("Coleção não encontrada");
    }

    collection.update(data);

    return collection;
  }

  async deleteCollection(userId, collectionId) {
    const collection =
      await CollectionRepository.FindCollectionById(collectionId);

    if (!collection || collection.user_id !== userId) {
      throw new Error("Coleção não encontrada");
    }

    collection.destroy();

    return collection;
  }
}

export default new CollectionService();
