import { z } from 'zod';
import { createInsertSchema } from 'drizzle-zod';
import { pgTable, text, timestamp, uuid, integer } from 'drizzle-orm/pg-core';

// AI Traffic Tsunami Product Schema
export const products = pgTable('products', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  description: text('description').notNull(),
  price: integer('price').notNull(),
  features: text('features').array().notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// Product insert schema
export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
  createdAt: true,
});

// Types
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;

// Traffic feature schema
export const trafficFeatures = pgTable('traffic_features', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  description: text('description').notNull(),
  icon: text('icon').notNull(),
  benefits: text('benefits').array().notNull(),
});

export const insertTrafficFeatureSchema = createInsertSchema(trafficFeatures).omit({
  id: true,
});

export type InsertTrafficFeature = z.infer<typeof insertTrafficFeatureSchema>;
export type TrafficFeature = typeof trafficFeatures.$inferSelect;