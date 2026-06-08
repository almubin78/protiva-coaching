require('dotenv').config()

const PORT = process.env.PORT;
const MONGODB_URI = process.env.MONGODB_URI;
const JSON_WEB_ACTIVATION_KEY = process.env.JSON_WEB_ACTIVATION_KEY;

module.exports={
    PORT,MONGODB_URI,JSON_WEB_ACTIVATION_KEY
}


