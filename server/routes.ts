import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/portfolio", async (_req, res) => {
    const data = await storage.getPortfolioData();
    res.json(data);
  });

  return httpServer;
}
