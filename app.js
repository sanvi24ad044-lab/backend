const express = require('express');
const cors = require('cors');
const {MongoClient} = require('mongodb');

const app = express();
const username = "sanvi24ad044_db_user";
const password = "BIQrhEVGWI1AVgiq";
const url="mongodb://sanvi24ad044_db_user:BIQrhEVGWI1AVgiq@ac-9jajelf-shard-00-00.mrbmcxj.mongodb.net:27017,ac-9jajelf-shard-00-01.mrbmcxj.mongodb.net:27017,ac-9jajelf-shard-00-02.mrbmcxj.mongodb.net:27017/?ssl=true&replicaSet=atlas-xupqay-shard-0&authSource=admin";
