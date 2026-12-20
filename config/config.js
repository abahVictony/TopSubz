require('dotenv').config()

const db = process.env.DBNAME;
const password = process.env.DBPASSWORD;
const username = process.env.DBUSERNAME;
const host = process.env.DBHOST;

module.exports={
  "development": {
    "username": username,
    "password": password,
    "database": db,
    "host": host,
    "dialect": "mysql"
  },
  "test": {
    "username": "root",
    "password": null,
    "database": "database_test",
    "host": "127.0.0.1",
    "dialect": "mysql"
  },
  "production": {
    "username": "root",
    "password": null,
    "database": "database_production",
    "host": "127.0.0.1",
    "dialect": "mysql"
  }
}
