import rateLimit from "express-rate-limit";

const limiter = rateLimit({
  windowMs: 10 * 1000, // 1 minute
  max: 5,             // limit each IP to 5 requests per window
  standardHeaders: true,
  legacyHeaders: false,
   handler: (req, res) => {
    res.status(429).json({
      success: false,
      message: "Too many requests. Chill for 10 seconds.",
    });
  },
});

export default limiter
