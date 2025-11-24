import { createLoginAttempt } from "../data/loginAttempts.js";

export const login = (req, res) => {
  const { email } = req.body;

  // capture best-effort client info
  const ip = req.headers["x-forwarded-for"] || req.ip || null;
  const userAgent = req.get("User-Agent") || null;

  // record mock login attempt (success = true for this mock)
  createLoginAttempt({ identifier: email || 'unknown', success: true, ip, userAgent });

  // Mock login response (unchanged)
  res.json({
    message: "Login successful (mock)",
    user: {
      id: "demo-user-id",
      name: "Demo User",
      email: email || "demo@example.com",
      role: "student",
    },
    token: "fake-jwt-token-for-training-only",
  });
};

export const register = (req, res) => {
  const { name, email } = req.body;
  res.status(201).json({
    message: "User registered (mock)",
    user: {
      id: "new-user-id",
      name,
      email,
      role: "student",
    },
  });
};
