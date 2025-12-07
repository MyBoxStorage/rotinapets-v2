import { sql } from "drizzle-orm";
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  decimal,
  boolean,
  date,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table - supports both traditional auth and Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  password: varchar("password"),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  phone: varchar("phone"),
  address: varchar("address"),
  profileImageUrl: varchar("profile_image_url"),
  authProvider: varchar("auth_provider").default("local"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Pet profiles - up to 10 per user
export const pets = pgTable("pets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: varchar("name").notNull(),
  species: varchar("species").notNull(), // 'dog' or 'cat'
  breed: varchar("breed"),
  birthDate: date("birth_date"),
  gender: varchar("gender"), // 'male', 'female', 'unknown'
  weight: decimal("weight", { precision: 5, scale: 2 }),
  activityLevel: varchar("activity_level"), // 'low', 'medium', 'high'
  photoUrl: varchar("photo_url"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => [
  index("IDX_pets_user_id").on(table.userId),
]);

// Events for unified calendar (personal + pets)
export const events = pgTable("events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  petId: varchar("pet_id").references(() => pets.id, { onDelete: "cascade" }),
  title: varchar("title").notNull(),
  description: text("description"),
  category: varchar("category").notNull(), // 'personal', 'health', 'grooming', 'training', 'feeding', 'walk', 'vet', 'vaccine'
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date"),
  allDay: boolean("all_day").default(false),
  recurrence: varchar("recurrence"), // 'none', 'daily', 'weekly', 'monthly', 'yearly'
  recurrenceEnd: date("recurrence_end"),
  color: varchar("color"),
  completed: boolean("completed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => [
  index("IDX_events_user_id").on(table.userId),
  index("IDX_events_pet_id").on(table.petId),
  index("IDX_events_start_date").on(table.startDate),
]);

// Habit definitions for trackers
export const habits = pgTable("habits", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  petId: varchar("pet_id").references(() => pets.id, { onDelete: "cascade" }),
  name: varchar("name").notNull(),
  description: text("description"),
  category: varchar("category").notNull(), // 'personal', 'pet_care', 'health', 'training', 'feeding', 'exercise'
  frequency: varchar("frequency").notNull(), // 'daily', 'weekly', 'custom'
  targetDays: integer("target_days").default(7), // days per week goal
  icon: varchar("icon"),
  color: varchar("color"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => [
  index("IDX_habits_user_id").on(table.userId),
  index("IDX_habits_pet_id").on(table.petId),
]);

// Daily habit check-ins
export const habitEntries = pgTable("habit_entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  habitId: varchar("habit_id").notNull().references(() => habits.id, { onDelete: "cascade" }),
  date: date("date").notNull(),
  completed: boolean("completed").default(false),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index("IDX_habit_entries_habit_id").on(table.habitId),
  index("IDX_habit_entries_date").on(table.date),
]);

// Health records for pets
export const healthRecords = pgTable("health_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  petId: varchar("pet_id").notNull().references(() => pets.id, { onDelete: "cascade" }),
  recordType: varchar("record_type").notNull(), // 'vaccine', 'deworming', 'weight', 'vet_visit', 'medication', 'surgery', 'exam'
  title: varchar("title").notNull(),
  date: date("date").notNull(),
  description: text("description"),
  veterinarian: varchar("veterinarian"),
  clinic: varchar("clinic"),
  weight: decimal("weight", { precision: 5, scale: 2 }),
  nextDueDate: date("next_due_date"),
  attachmentUrl: varchar("attachment_url"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => [
  index("IDX_health_records_pet_id").on(table.petId),
  index("IDX_health_records_date").on(table.date),
  index("IDX_health_records_type").on(table.recordType),
]);

// Reminders for events and health records
export const reminders = pgTable("reminders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  eventId: varchar("event_id").references(() => events.id, { onDelete: "cascade" }),
  healthRecordId: varchar("health_record_id").references(() => healthRecords.id, { onDelete: "cascade" }),
  title: varchar("title").notNull(),
  message: text("message"),
  reminderDate: timestamp("reminder_date").notNull(),
  channel: varchar("channel").default("app"), // 'app', 'email', 'push'
  sent: boolean("sent").default(false),
  read: boolean("read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index("IDX_reminders_user_id").on(table.userId),
  index("IDX_reminders_reminder_date").on(table.reminderDate),
]);

// Feeding profiles for food calculator
export const feedingProfiles = pgTable("feeding_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  petId: varchar("pet_id").notNull().references(() => pets.id, { onDelete: "cascade" }),
  foodBrand: varchar("food_brand"),
  foodType: varchar("food_type"), // 'dry', 'wet', 'mixed', 'raw'
  caloriesPerGram: decimal("calories_per_gram", { precision: 5, scale: 2 }),
  dailyPortionGrams: decimal("daily_portion_grams", { precision: 6, scale: 2 }),
  mealsPerDay: integer("meals_per_day").default(2),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => [
  index("IDX_feeding_profiles_pet_id").on(table.petId),
]);

// ==================== SCHEMAS AND TYPES ====================

// User schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const registerUserSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
  firstName: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  lastName: z.string().min(2, "Sobrenome deve ter pelo menos 2 caracteres"),
  phone: z.string().min(10, "Telefone inválido"),
  address: z.string().optional(),
});

export const loginUserSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(1, "Senha é obrigatória"),
});

// Pet schemas
export const insertPetSchema = createInsertSchema(pets).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const createPetSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),
  species: z.enum(["dog", "cat"], { required_error: "Selecione o tipo de pet" }),
  breed: z.string().optional(),
  birthDate: z.string().optional(),
  gender: z.enum(["male", "female", "unknown"]).optional(),
  weight: z.string().optional(),
  activityLevel: z.enum(["low", "medium", "high"]).optional(),
  photoUrl: z.string().optional(),
  notes: z.string().optional(),
});

// Event schemas
export const insertEventSchema = createInsertSchema(events).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const createEventSchema = z.object({
  petId: z.string().optional(),
  title: z.string().min(1, "Título é obrigatório"),
  description: z.string().optional(),
  category: z.enum(["personal", "health", "grooming", "training", "feeding", "walk", "vet", "vaccine"]),
  startDate: z.string(),
  endDate: z.string().optional(),
  allDay: z.boolean().optional(),
  recurrence: z.enum(["none", "daily", "weekly", "monthly", "yearly"]).optional(),
  recurrenceEnd: z.string().optional(),
  color: z.string().optional(),
});

// Habit schemas
export const insertHabitSchema = createInsertSchema(habits).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const createHabitSchema = z.object({
  petId: z.string().optional(),
  name: z.string().min(1, "Nome é obrigatório"),
  description: z.string().optional(),
  category: z.enum(["personal", "pet_care", "health", "training", "feeding", "exercise"]),
  frequency: z.enum(["daily", "weekly", "custom"]),
  targetDays: z.number().min(1).max(7).optional(),
  icon: z.string().optional(),
  color: z.string().optional(),
});

// Habit entry schemas
export const insertHabitEntrySchema = createInsertSchema(habitEntries).omit({
  id: true,
  createdAt: true,
});

export const createHabitEntrySchema = z.object({
  habitId: z.string(),
  date: z.string(),
  completed: z.boolean(),
  notes: z.string().optional(),
});

// Health record schemas
export const insertHealthRecordSchema = createInsertSchema(healthRecords).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const createHealthRecordSchema = z.object({
  petId: z.string(),
  recordType: z.enum(["vaccine", "deworming", "weight", "vet_visit", "medication", "surgery", "exam"]),
  title: z.string().min(1, "Título é obrigatório"),
  date: z.string(),
  description: z.string().optional(),
  veterinarian: z.string().optional(),
  clinic: z.string().optional(),
  weight: z.string().optional(),
  nextDueDate: z.string().optional(),
  attachmentUrl: z.string().optional(),
  notes: z.string().optional(),
});

// Reminder schemas
export const insertReminderSchema = createInsertSchema(reminders).omit({
  id: true,
  createdAt: true,
});

// Feeding profile schemas
export const insertFeedingProfileSchema = createInsertSchema(feedingProfiles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const createFeedingProfileSchema = z.object({
  petId: z.string(),
  foodBrand: z.string().optional(),
  foodType: z.enum(["dry", "wet", "mixed", "raw"]).optional(),
  caloriesPerGram: z.string().optional(),
  dailyPortionGrams: z.string().optional(),
  mealsPerDay: z.number().min(1).max(10).optional(),
  notes: z.string().optional(),
});

// ==================== TYPE EXPORTS ====================

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type RegisterUser = z.infer<typeof registerUserSchema>;
export type LoginUser = z.infer<typeof loginUserSchema>;

export type Pet = typeof pets.$inferSelect;
export type InsertPet = typeof pets.$inferInsert;
export type CreatePet = z.infer<typeof createPetSchema>;

export type Event = typeof events.$inferSelect;
export type InsertEvent = typeof events.$inferInsert;
export type CreateEvent = z.infer<typeof createEventSchema>;

export type Habit = typeof habits.$inferSelect;
export type InsertHabit = typeof habits.$inferInsert;
export type CreateHabit = z.infer<typeof createHabitSchema>;

export type HabitEntry = typeof habitEntries.$inferSelect;
export type InsertHabitEntry = typeof habitEntries.$inferInsert;
export type CreateHabitEntry = z.infer<typeof createHabitEntrySchema>;

export type HealthRecord = typeof healthRecords.$inferSelect;
export type InsertHealthRecord = typeof healthRecords.$inferInsert;
export type CreateHealthRecord = z.infer<typeof createHealthRecordSchema>;

export type Reminder = typeof reminders.$inferSelect;
export type InsertReminder = typeof reminders.$inferInsert;

export type FeedingProfile = typeof feedingProfiles.$inferSelect;
export type InsertFeedingProfile = typeof feedingProfiles.$inferInsert;
export type CreateFeedingProfile = z.infer<typeof createFeedingProfileSchema>;
