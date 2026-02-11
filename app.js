import express from "express";
import presignedRouter from "./presigned-upload.js";

const app = express();
app.use(express.json());

app.use("/api", presignedRouter);

app.listen(3000, () => console.log("Server running"));
