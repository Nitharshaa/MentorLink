// import mongoose from "mongoose";

// const connectDB = async () => {

//     mongoose.connection.on('connected', () => console.log("Database Connected"))


//    await mongoose.connect(`${process.env.MONGO_URI}/mentorlink`)
// }

// export default connectDB



// import mongoose from "mongoose";

// const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log("✅ MongoDB Connected Successfully");
//   } catch (error) {
//     console.error("❌ MongoDB connection error:", error.message);
//   }
// };

// export default connectDB;




// import mongoose from "mongoose";

// const connectDB = async () => {
//   try {
//     // Log successful connection
//     mongoose.connection.on('connected', () => console.log("✅ Database Connected"));

//     // Connect with options (important for Node.js v22)
//     await mongoose.connect(`${process.env.MONGO_URI}/mentorlink`, {
//       serverSelectionTimeoutMS: 5000,   // timeout protection
//       tlsInsecure: true,                // bypass strict TLS (fixes Node 22 SSL issue)
//     });

//   } catch (error) {
//     console.error("❌ MongoDB Connection Error:", error.message);
//     process.exit(1); // stop the server if DB connection fails
//   }
// };

// export default connectDB;




// import mongoose from "mongoose";

// const connectDB = async () => {
//   try {
//     mongoose.connection.on('connected', () => console.log("✅ Local MongoDB Connected"));

//     await mongoose.connect(`${process.env.MONGO_URI}/mentorlink`, {
//       useNewUrlParser: true,
//       useUnifiedTopology: true,
//       // remove TLS/SSL options completely for local
//     });

//   } catch (error) {
//     console.error("❌ MongoDB Connection Error:", error.message);
//     process.exit(1);
//   }
// };

// export default connectDB;


import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose.connection.on('connected', () => console.log("✅ Local MongoDB Connected"));

    await mongoose.connect(`${process.env.MONGO_URI}/mentorlink`);
    
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};

export default connectDB;


