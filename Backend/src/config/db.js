import mongoose from "mongoose"
import { ENV } from "./env"

export const connectDB = async() => {

    try {
        const conn = await mongoose.connect(ENV.DB_URL)
        console.log(`Connected to mongoDB: ${conn.connection.host}`)
    } catch (error) {
        console.error("MONGODB connection error");
        process.exit(1);
    }
}



// const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI, {
//       useNewUrlParser: true,
//       useUnifiedTopology: true,
//     });
//     console.log('MongoDB connected successfully');
//   } catch (error) {
//     console.error('MongoDB connection error:', error);
//     process.exit(1);
//   }
// };

// module.exports = connectDB;