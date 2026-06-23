import express from "express";
import notesRoutes from "./routess/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors"

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5001;

connectDB();

app.use(express.json());
app.use(cors({
    origin:"http://localhost:5173"
}));
app.use("/api/notes", notesRoutes);

app.listen(PORT, () => {
    console.log("Server is running on port 3000");
});



