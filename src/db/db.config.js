require('dotenv').config();

const { DATABASE_URL, NODE_ENV } = process.env;

module.exports = {
  production: {
    use_env_variable: "DATABASE_URL",
    dialect: "postgres",
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    },
  },

  development: DATABASE_URL
    ? {
        use_env_variable: "DATABASE_URL",
        dialect: "postgres",
        logging: console.log,
      }
    : {
        username: "postgres",
        password: "", // always keep it as a string, not undefined or null
        database: "postgres",
        host: "localhost",
        dialect: "postgres",
        logging: console.log,
      },
};
