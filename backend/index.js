import express from "express"
import cors from "cors"
import userRoutes from "./routes/userRoutes.js"


const app = express();

// middleware 

app.use(cors());
app.use(express.json());
app.use("/api/users", userRoutes)

// test route 
app.get("/", (req, res) => {
    res.send('Backend is running');
});

// create port 
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});