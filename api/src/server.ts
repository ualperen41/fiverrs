import type {} from "./types/express.js";
import mongoose from "mongoose";
import { config } from "./config/enviroment.js";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js";
import gigRoutes from "./routes/gig.routes.js";
import { NotFound } from "./utils/error.js";
import errorHandler from "./middlewares/errorHandler.js";
import { globalLimiter } from "./utils/rateLimit.js";
// veritabanı bağlantısı (serverless uyumlu)
let dbPromise: Promise<typeof mongoose> | null = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;
  if (!dbPromise) {
    dbPromise = mongoose
      .connect(config.MONGO_URI)
      .then((conn) => {
        console.log("🟢 MongoDB'ye Bağlandı");
        return conn;
      })
      .catch((err) => {
        dbPromise = null;
        console.log("🔴 MongoDB'ye Bağlanamadı:", err.message);
        throw err;
      });
  }
  await dbPromise;
};

// express uygulaması oluştur
const app = express();

// vercel proxy arkasında rate-limit ve cookie için gerekli
app.set("trust proxy", 1);

// middleware'leri tanımla
app.use(cors({ origin: config.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: "100kb" }));
app.use(cookieParser());

// route'ları tanımla
app.use("/api/health", (req, res) =>
  res.json({
    message: "Backend sağlıklı bir şekilde çalışıyor",
    date: Date.now(),
  }),
);

// veritabanı bağlantısını garantiye al
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/gigs", globalLimiter, gigRoutes);

// 404 route
app.use((req, res, next) => next(new NotFound()));
// global error mw
app.use(errorHandler);

// sadece local ortamda portu dinle (Vercel serverless modda export default kullanır)
if (!process.env.VERCEL) {
  connectDB().catch(() => {});
  app.listen(config.PORT, () =>
    console.log(`🔵 Server ${config.PORT} portunu dinlemeye başladı`),
  );
}

export default app;
