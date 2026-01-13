import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// User table (kept for potential auth)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Portfolio Profile
export interface Profile {
  id: string;
  firstName: string;
  lastName: string;
  title: string;
  photo: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
}

// Presentation Article (15 pts)
export interface Presentation {
  id: string;
  values: string; // Mes valeurs
  professionalProject: string; // Mon projet professionnel
  humanQualities: string; // Mes qualités humaines
  interests: string; // Mes centres d'intérêt
}

// Competence (30 pts per competence)
export interface Competence {
  id: string;
  name: string;
  type: "technical" | "human"; // technique ou humaine
  icon: string;
  level: number; // 1-5 pour le schéma comparatif
  levelLabel: string; // Débutant, Initié, Autonome, Confirmé, Expert
  definition: string; // Ma définition
  proofElements: string; // Mes éléments de preuve (anecdotes)
  selfCriticism: string; // Mon autocritique
  evolution: string; // Mon évolution
  relatedRealisations: string[]; // IDs des réalisations liées
}

// Realisation (20 pts per realisation)
export interface Realisation {
  id: string;
  name: string;
  shortDescription: string;
  icon: string;
  presentation: string; // Présentation, définition du projet
  objectives: string; // Objectifs, contexte, enjeu, risques
  steps: string; // Les étapes - ce que j'ai fait
  actors: string; // Les acteurs - interactions
  results: string; // Les résultats
  future: string; // Les lendemains du projet
  criticalView: string; // Mon regard critique
  relatedCompetences: string[]; // IDs des compétences liées
}

// Experience (5 pts)
export interface Experience {
  id: string;
  type: "work" | "education" | "certification";
  startDate: string;
  endDate?: string; // Optional for ongoing positions
  title: string; // Poste ou diplôme
  organization: string; // Entreprise ou établissement
  logo: string;
  location: string;
  website: string;
  // 2nd level details
  responsibility?: string; // Chef de projet, etc.
  status?: string; // Stagiaire, alternant
  description: string; // Détail des missions ou présentation
  relatedRealisations: string[];
  relatedCompetences: string[];
}

// Full Portfolio Data
export interface PortfolioData {
  profile: Profile;
  presentation: Presentation;
  competences: Competence[];
  realisations: Realisation[];
  experiences: Experience[];
}
