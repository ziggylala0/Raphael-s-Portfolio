import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";

dotenv.config();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const sanitizeHeaderValue = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.set("trust proxy", 1);
  app.use(express.json({ limit: "16kb" }));

  // Serve static videos with full HTTP range support for streaming
  app.use('/videos', express.static(path.join(process.cwd(), 'public/videos')));

  const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 5, // Limit each IP to 5 contact submissions per 15-minute window
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: {
      code: "RATE_LIMITED",
      error: "Too many contact requests. Please wait 15 minutes or reach out directly via email or WhatsApp.",
    },
  });

  // API Route for sending emails
  app.post("/api/contact", contactLimiter, async (req, res) => {
    const body = req.body && typeof req.body === "object" ? req.body : {};
    const { name, email, subject, message, website } = body as Record<string, unknown>;

    // Hidden honeypot check to block automated bot submissions
    if (typeof website === "string" && website.trim().length > 0) {
      return res.status(400).json({ error: "Invalid form submission." });
    }

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string"
    ) {
      return res.status(400).json({ error: "Invalid form payload." });
    }

    const cleanName = sanitizeHeaderValue(name);
    const cleanEmail = sanitizeHeaderValue(email);
    const cleanSubject = sanitizeHeaderValue(subject);
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
      return res.status(400).json({ error: "Please fill in all required fields." });
    }

    if (!EMAIL_REGEX.test(cleanEmail) || cleanEmail.length > 254) {
      return res.status(400).json({ error: "Please provide a valid email address." });
    }

    if (cleanName.length > 120 || cleanSubject.length > 200 || cleanMessage.length > 5000) {
      return res.status(400).json({ error: "One or more fields exceed the maximum allowed length." });
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      return res.status(503).json({
        code: "SMTP_NOT_CONFIGURED",
        error: "Direct email relay is not configured on this server."
      });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: "adamuraphael40@gmail.com",
      subject: `[Portfolio Inquiry] ${cleanSubject} — from ${cleanName}`,
      text: `
Name: ${cleanName}
Email: ${cleanEmail}
Subject: ${cleanSubject}

Message:
${cleanMessage}
      `,
      replyTo: cleanEmail
    };

    try {
      await transporter.sendMail(mailOptions);
      res.status(200).json({ message: "Email sent successfully" });
    } catch (error: unknown) {
      console.error("Error sending email:", error);

      const err = error as { message?: string; code?: string };
      let errorMessage = "Failed to send email. Please check your configuration.";

      if (err.message?.includes("Invalid login") || err.code === "EAUTH") {
        errorMessage = "Gmail Authentication Failed: You must use a 'Google App Password', not your regular Gmail password. Please generate one in your Google Account security settings.";
      }

      res.status(500).json({ error: errorMessage });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
