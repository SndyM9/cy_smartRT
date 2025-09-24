const { defineConfig } = require("cypress");
require('dotenv').config();

module.exports = defineConfig({
  e2e: {
    baseUrl: process.env.BASE_URL, //cy visit base url | cy.visit('/')
    env:{
      username: process.env.USERNAME,
      password: process.env.PASSWORD
    },
    
  },
});
