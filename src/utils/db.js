import mongoose from "mongoose";

let userDBConnection = null;
let DBConnection = null;

const connect = async () => {
  if (!userDBConnection || userDBConnection.readyState !== 1) {
    userDBConnection = mongoose.createConnection(process.env.MONGO_URL_U);
    // console.log("Connected to user cluster");
  }

  if (!DBConnection || DBConnection.readyState !== 1) {
    DBConnection = mongoose.createConnection(process.env.MONGO_URL_OTHERS);
    // console.log("Connected to db cluster");
  }

  return { userDBConnection, DBConnection };
};

export { connect };
