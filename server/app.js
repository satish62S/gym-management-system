import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import * as dotenv from "dotenv";

import { connectDB } from "./utils/connectDB.js";
import authRoute from "./routes/authRoute.js";
import planRoute from "./routes/planCategoryRoute.js";
import subscriptionRoute from "./routes/subscriptionRoute.js";
import ContactRoute from "./routes/contactRoute.js";
import feedBackRoute from "./routes/feedBackRoute.js";
import memberRoute from "./routes/memberRoute.js";
import trainerRoute from "./routes/trainerRoute.js";
import attendanceRoute from "./routes/attendanceRoute.js";
import paymentRoute from "./routes/paymentRoute.js";
import { updateMembershipStatusForAll } from "./controlllers/memberController.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

dotenv.config();
const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("server is running successfully");
});

app.use("/api/v1/auth", authRoute);
app.use("/api/v1/plan", planRoute);
app.use("/api/v1/subscription", subscriptionRoute);
app.use("/api/v1/contact", ContactRoute);
app.use("/api/v1/feedback", feedBackRoute);
app.use("/api/v1/member", memberRoute);
app.use("/api/v1/trainer", trainerRoute);
app.use("/api/v1/attendance", attendanceRoute);
app.use("/api/v1/payment", paymentRoute);

const startServer = async () => {
  try {
    await connectDB();
    await updateMembershipStatusForAll();
    app.listen(PORT, () => {
      console.log(`server is running on port ${PORT}`);
    });
  } catch (err) {
    console.log(err || "some error in starting server");
  }
};

startServer();
