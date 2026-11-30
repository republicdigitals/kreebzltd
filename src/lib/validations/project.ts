import { z } from "zod";

export const progressUpdateSchema = z.object({
  date: z.string().default(""),
  milestone: z.string().min(1, "Milestone is required"),
  detail: z.string().default(""),
  image: z.string().nullable().optional(),
  imageLabel: z.string().nullable().optional(),
});

export const projectMediaItemSchema = z.object({
  src: z.string().min(1, "Media URL is required"),
  label: z.string().default(""),
});

export const siteMediaSchema = z.object({
  clips: z.array(projectMediaItemSchema).default([]),
  photos: z.array(projectMediaItemSchema).default([]),
});

export const projectAssetsSchema = z.object({
  heroImage: z.string().max(2048).default(""),
  heroImageLabel: z.string().max(500).default(""),
  cardImage: z.string().max(2048).default(""),
  detailImage: z.string().max(2048).default(""),
  video: z.string().max(2048).default(""),
  videoPoster: z.string().max(2048).default(""),
  renders: z.array(projectMediaItemSchema).max(24).default([]),
  floorImages: z.record(z.string(), z.string().max(2048)).default({}),
});

export const updateProjectSchema = z.object({
  name: z.string().min(1, "Project name is required").optional(),
  status: z.string().max(200).optional(),
  location: z.string().max(200).optional(),
  summary: z.string().max(2000).optional(),
  progress: z.array(progressUpdateSchema).default([]),
  siteMedia: siteMediaSchema,
  assets: projectAssetsSchema.optional(),
});

export const createProjectSchema = z.object({
  name: z.string().min(1, "Project name is required").max(120),
  location: z.string().max(200).optional(),
  summary: z.string().max(2000).optional(),
});
