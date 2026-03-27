"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn("books", "title", {
      type: Sequelize.STRING,
      allowNull: false,
    });
  },

  async down(queryInterface) {
    await queryInterface.changeColumn("books", "title", {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true,
    });
  },
};
