import {
  users,
  pets,
  events,
  habits,
  habitEntries,
  healthRecords,
  reminders,
  feedingProfiles,
  type User,
  type UpsertUser,
  type RegisterUser,
  type Pet,
  type InsertPet,
  type Event,
  type InsertEvent,
  type Habit,
  type InsertHabit,
  type HabitEntry,
  type InsertHabitEntry,
  type HealthRecord,
  type InsertHealthRecord,
  type Reminder,
  type InsertReminder,
  type FeedingProfile,
  type InsertFeedingProfile,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, gte, lte, desc, asc, count } from "drizzle-orm";
import session from "express-session";
import connectPg from "connect-pg-simple";

const PostgresSessionStore = connectPg(session);

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(userData: RegisterUser & { password: string }): Promise<User>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Pets
  getPetsByUserId(userId: string): Promise<Pet[]>;
  getPetById(id: string): Promise<Pet | undefined>;
  getPetCount(userId: string): Promise<number>;
  createPet(pet: InsertPet): Promise<Pet>;
  updatePet(id: string, pet: Partial<InsertPet>): Promise<Pet | undefined>;
  deletePet(id: string): Promise<boolean>;
  
  // Events
  getEventsByUserId(userId: string, startDate?: Date, endDate?: Date): Promise<Event[]>;
  getEventById(id: string): Promise<Event | undefined>;
  createEvent(event: InsertEvent): Promise<Event>;
  updateEvent(id: string, event: Partial<InsertEvent>): Promise<Event | undefined>;
  deleteEvent(id: string): Promise<boolean>;
  
  // Habits
  getHabitsByUserId(userId: string): Promise<Habit[]>;
  getHabitById(id: string): Promise<Habit | undefined>;
  createHabit(habit: InsertHabit): Promise<Habit>;
  updateHabit(id: string, habit: Partial<InsertHabit>): Promise<Habit | undefined>;
  deleteHabit(id: string): Promise<boolean>;
  
  // Habit Entries
  getHabitEntriesByHabitId(habitId: string, startDate?: string, endDate?: string): Promise<HabitEntry[]>;
  getHabitEntriesByDate(userId: string, date: string): Promise<HabitEntry[]>;
  createHabitEntry(entry: InsertHabitEntry): Promise<HabitEntry>;
  updateHabitEntry(id: string, entry: Partial<InsertHabitEntry>): Promise<HabitEntry | undefined>;
  
  // Health Records
  getHealthRecordsByPetId(petId: string): Promise<HealthRecord[]>;
  getHealthRecordById(id: string): Promise<HealthRecord | undefined>;
  createHealthRecord(record: InsertHealthRecord): Promise<HealthRecord>;
  updateHealthRecord(id: string, record: Partial<InsertHealthRecord>): Promise<HealthRecord | undefined>;
  deleteHealthRecord(id: string): Promise<boolean>;
  
  // Reminders
  getRemindersByUserId(userId: string): Promise<Reminder[]>;
  getUnreadReminders(userId: string): Promise<Reminder[]>;
  getPendingReminders(): Promise<Reminder[]>;
  createReminder(reminder: InsertReminder): Promise<Reminder>;
  markReminderAsRead(id: string): Promise<boolean>;
  markReminderAsSent(id: string): Promise<boolean>;
  
  // Feeding Profiles
  getFeedingProfileByPetId(petId: string): Promise<FeedingProfile | undefined>;
  createFeedingProfile(profile: InsertFeedingProfile): Promise<FeedingProfile>;
  updateFeedingProfile(id: string, profile: Partial<InsertFeedingProfile>): Promise<FeedingProfile | undefined>;
  
  sessionStore: session.Store;
}

export class DatabaseStorage implements IStorage {
  sessionStore: session.Store;

  constructor() {
    this.sessionStore = new PostgresSessionStore({
      conString: process.env.DATABASE_URL,
      createTableIfMissing: false,
      tableName: "sessions",
    });
  }

  // ==================== USERS ====================
  
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(userData: RegisterUser & { password: string }): Promise<User> {
    const [user] = await db
      .insert(users)
      .values({
        email: userData.email,
        password: userData.password,
        firstName: userData.firstName,
        lastName: userData.lastName,
        phone: userData.phone,
        address: userData.address || null,
        authProvider: "local",
      })
      .returning();
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // ==================== PETS ====================
  
  async getPetsByUserId(userId: string): Promise<Pet[]> {
    return await db
      .select()
      .from(pets)
      .where(eq(pets.userId, userId))
      .orderBy(asc(pets.createdAt));
  }

  async getPetById(id: string): Promise<Pet | undefined> {
    const [pet] = await db.select().from(pets).where(eq(pets.id, id));
    return pet;
  }

  async getPetCount(userId: string): Promise<number> {
    const [result] = await db
      .select({ count: count() })
      .from(pets)
      .where(eq(pets.userId, userId));
    return result?.count || 0;
  }

  async createPet(pet: InsertPet): Promise<Pet> {
    const [newPet] = await db.insert(pets).values(pet).returning();
    return newPet;
  }

  async updatePet(id: string, petData: Partial<InsertPet>): Promise<Pet | undefined> {
    const [updatedPet] = await db
      .update(pets)
      .set({ ...petData, updatedAt: new Date() })
      .where(eq(pets.id, id))
      .returning();
    return updatedPet;
  }

  async deletePet(id: string): Promise<boolean> {
    const result = await db.delete(pets).where(eq(pets.id, id));
    return true;
  }

  // ==================== EVENTS ====================
  
  async getEventsByUserId(userId: string, startDate?: Date, endDate?: Date): Promise<Event[]> {
    let query = db.select().from(events).where(eq(events.userId, userId));
    
    if (startDate && endDate) {
      return await db
        .select()
        .from(events)
        .where(
          and(
            eq(events.userId, userId),
            gte(events.startDate, startDate),
            lte(events.startDate, endDate)
          )
        )
        .orderBy(asc(events.startDate));
    }
    
    return await db
      .select()
      .from(events)
      .where(eq(events.userId, userId))
      .orderBy(asc(events.startDate));
  }

  async getEventById(id: string): Promise<Event | undefined> {
    const [event] = await db.select().from(events).where(eq(events.id, id));
    return event;
  }

  async createEvent(event: InsertEvent): Promise<Event> {
    const [newEvent] = await db.insert(events).values(event).returning();
    return newEvent;
  }

  async updateEvent(id: string, eventData: Partial<InsertEvent>): Promise<Event | undefined> {
    const [updatedEvent] = await db
      .update(events)
      .set({ ...eventData, updatedAt: new Date() })
      .where(eq(events.id, id))
      .returning();
    return updatedEvent;
  }

  async deleteEvent(id: string): Promise<boolean> {
    await db.delete(events).where(eq(events.id, id));
    return true;
  }

  // ==================== HABITS ====================
  
  async getHabitsByUserId(userId: string): Promise<Habit[]> {
    return await db
      .select()
      .from(habits)
      .where(eq(habits.userId, userId))
      .orderBy(asc(habits.createdAt));
  }

  async getHabitById(id: string): Promise<Habit | undefined> {
    const [habit] = await db.select().from(habits).where(eq(habits.id, id));
    return habit;
  }

  async createHabit(habit: InsertHabit): Promise<Habit> {
    const [newHabit] = await db.insert(habits).values(habit).returning();
    return newHabit;
  }

  async updateHabit(id: string, habitData: Partial<InsertHabit>): Promise<Habit | undefined> {
    const [updatedHabit] = await db
      .update(habits)
      .set({ ...habitData, updatedAt: new Date() })
      .where(eq(habits.id, id))
      .returning();
    return updatedHabit;
  }

  async deleteHabit(id: string): Promise<boolean> {
    await db.delete(habits).where(eq(habits.id, id));
    return true;
  }

  // ==================== HABIT ENTRIES ====================
  
  async getHabitEntriesByHabitId(habitId: string, startDate?: string, endDate?: string): Promise<HabitEntry[]> {
    if (startDate && endDate) {
      return await db
        .select()
        .from(habitEntries)
        .where(
          and(
            eq(habitEntries.habitId, habitId),
            gte(habitEntries.date, startDate),
            lte(habitEntries.date, endDate)
          )
        )
        .orderBy(desc(habitEntries.date));
    }
    
    return await db
      .select()
      .from(habitEntries)
      .where(eq(habitEntries.habitId, habitId))
      .orderBy(desc(habitEntries.date));
  }

  async getHabitEntriesByDate(userId: string, date: string): Promise<HabitEntry[]> {
    const userHabits = await this.getHabitsByUserId(userId);
    const habitIds = userHabits.map(h => h.id);
    
    if (habitIds.length === 0) return [];
    
    const entries: HabitEntry[] = [];
    for (const habitId of habitIds) {
      const [entry] = await db
        .select()
        .from(habitEntries)
        .where(and(eq(habitEntries.habitId, habitId), eq(habitEntries.date, date)));
      if (entry) entries.push(entry);
    }
    return entries;
  }

  async createHabitEntry(entry: InsertHabitEntry): Promise<HabitEntry> {
    const [newEntry] = await db.insert(habitEntries).values(entry).returning();
    return newEntry;
  }

  async updateHabitEntry(id: string, entryData: Partial<InsertHabitEntry>): Promise<HabitEntry | undefined> {
    const [updatedEntry] = await db
      .update(habitEntries)
      .set(entryData)
      .where(eq(habitEntries.id, id))
      .returning();
    return updatedEntry;
  }

  // ==================== HEALTH RECORDS ====================
  
  async getHealthRecordsByPetId(petId: string): Promise<HealthRecord[]> {
    return await db
      .select()
      .from(healthRecords)
      .where(eq(healthRecords.petId, petId))
      .orderBy(desc(healthRecords.date));
  }

  async getHealthRecordById(id: string): Promise<HealthRecord | undefined> {
    const [record] = await db.select().from(healthRecords).where(eq(healthRecords.id, id));
    return record;
  }

  async createHealthRecord(record: InsertHealthRecord): Promise<HealthRecord> {
    const [newRecord] = await db.insert(healthRecords).values(record).returning();
    return newRecord;
  }

  async updateHealthRecord(id: string, recordData: Partial<InsertHealthRecord>): Promise<HealthRecord | undefined> {
    const [updatedRecord] = await db
      .update(healthRecords)
      .set({ ...recordData, updatedAt: new Date() })
      .where(eq(healthRecords.id, id))
      .returning();
    return updatedRecord;
  }

  async deleteHealthRecord(id: string): Promise<boolean> {
    await db.delete(healthRecords).where(eq(healthRecords.id, id));
    return true;
  }

  // ==================== REMINDERS ====================
  
  async getRemindersByUserId(userId: string): Promise<Reminder[]> {
    return await db
      .select()
      .from(reminders)
      .where(eq(reminders.userId, userId))
      .orderBy(desc(reminders.reminderDate));
  }

  async getUnreadReminders(userId: string): Promise<Reminder[]> {
    return await db
      .select()
      .from(reminders)
      .where(and(eq(reminders.userId, userId), eq(reminders.read, false)))
      .orderBy(desc(reminders.reminderDate));
  }

  async getPendingReminders(): Promise<Reminder[]> {
    const now = new Date();
    return await db
      .select()
      .from(reminders)
      .where(and(eq(reminders.sent, false), lte(reminders.reminderDate, now)))
      .orderBy(asc(reminders.reminderDate));
  }

  async createReminder(reminder: InsertReminder): Promise<Reminder> {
    const [newReminder] = await db.insert(reminders).values(reminder).returning();
    return newReminder;
  }

  async markReminderAsRead(id: string): Promise<boolean> {
    await db.update(reminders).set({ read: true }).where(eq(reminders.id, id));
    return true;
  }

  async markReminderAsSent(id: string): Promise<boolean> {
    await db.update(reminders).set({ sent: true }).where(eq(reminders.id, id));
    return true;
  }

  // ==================== FEEDING PROFILES ====================
  
  async getFeedingProfileByPetId(petId: string): Promise<FeedingProfile | undefined> {
    const [profile] = await db
      .select()
      .from(feedingProfiles)
      .where(eq(feedingProfiles.petId, petId));
    return profile;
  }

  async createFeedingProfile(profile: InsertFeedingProfile): Promise<FeedingProfile> {
    const [newProfile] = await db.insert(feedingProfiles).values(profile).returning();
    return newProfile;
  }

  async updateFeedingProfile(id: string, profileData: Partial<InsertFeedingProfile>): Promise<FeedingProfile | undefined> {
    const [updatedProfile] = await db
      .update(feedingProfiles)
      .set({ ...profileData, updatedAt: new Date() })
      .where(eq(feedingProfiles.id, id))
      .returning();
    return updatedProfile;
  }
}

export const storage = new DatabaseStorage();
