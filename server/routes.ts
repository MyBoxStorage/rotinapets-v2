import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth, isAuthenticated } from "./auth";
import { storage } from "./storage";
import {
  createPetSchema,
  createEventSchema,
  createHabitSchema,
  createHabitEntrySchema,
  createHealthRecordSchema,
  createFeedingProfileSchema,
} from "@shared/schema";

const MAX_PETS_PER_USER = 10;

function cleanEmptyStrings<T extends Record<string, any>>(obj: T): T {
  const result: Record<string, any> = { ...obj };
  for (const key of Object.keys(result)) {
    if (typeof result[key] === "string") {
      const trimmed = result[key].trim();
      if (trimmed === "") {
        result[key] = undefined;
      }
    }
  }
  return result as T;
}

const NUMERIC_FIELDS = ["weight", "caloriesPerGram", "dailyPortionGrams"];

function sanitizeNumericFields<T extends Record<string, any>>(obj: T): T {
  const result: Record<string, any> = { ...obj };
  for (const field of NUMERIC_FIELDS) {
    if (field in result && result[field] !== undefined) {
      const value = result[field];
      if (typeof value === "string") {
        const trimmed = value.trim();
        if (trimmed === "" || isNaN(parseFloat(trimmed))) {
          result[field] = undefined;
        }
      }
    }
  }
  return result as T;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check endpoints for deployment - must respond quickly
  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });
  
  app.get("/api/health", (_req, res) => {
    res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
  });

  setupAuth(app);

  // ==================== PETS ====================

  app.get("/api/pets", isAuthenticated, async (req, res) => {
    try {
      const pets = await storage.getPetsByUserId(req.user!.id);
      res.json(pets);
    } catch (error) {
      console.error("Error fetching pets:", error);
      res.status(500).json({ message: "Erro ao buscar pets" });
    }
  });

  app.get("/api/pets/:id", isAuthenticated, async (req, res) => {
    try {
      const pet = await storage.getPetById(req.params.id);
      if (!pet || pet.userId !== req.user!.id) {
        return res.status(404).json({ message: "Pet não encontrado" });
      }
      res.json(pet);
    } catch (error) {
      console.error("Error fetching pet:", error);
      res.status(500).json({ message: "Erro ao buscar pet" });
    }
  });

  app.post("/api/pets", isAuthenticated, async (req, res) => {
    try {
      const cleanedData = cleanEmptyStrings(req.body);
      const parsed = createPetSchema.safeParse(cleanedData);
      if (!parsed.success) {
        return res.status(400).json({ message: "Dados inválidos", errors: parsed.error.errors });
      }

      const petCount = await storage.getPetCount(req.user!.id);
      if (petCount >= MAX_PETS_PER_USER) {
        return res.status(400).json({ message: `Limite de ${MAX_PETS_PER_USER} pets atingido` });
      }

      const pet = await storage.createPet({
        ...parsed.data,
        userId: req.user!.id,
      });
      res.status(201).json(pet);
    } catch (error) {
      console.error("Error creating pet:", error);
      res.status(500).json({ message: "Erro ao criar pet" });
    }
  });

  app.patch("/api/pets/:id", isAuthenticated, async (req, res) => {
    try {
      const existingPet = await storage.getPetById(req.params.id);
      if (!existingPet || existingPet.userId !== req.user!.id) {
        return res.status(404).json({ message: "Pet não encontrado" });
      }

      const cleanedData = cleanEmptyStrings(req.body);
      const parsed = createPetSchema.partial().safeParse(cleanedData);
      if (!parsed.success) {
        return res.status(400).json({ message: "Dados inválidos", errors: parsed.error.errors });
      }

      const pet = await storage.updatePet(req.params.id, parsed.data);
      res.json(pet);
    } catch (error) {
      console.error("Error updating pet:", error);
      res.status(500).json({ message: "Erro ao atualizar pet" });
    }
  });

  app.delete("/api/pets/:id", isAuthenticated, async (req, res) => {
    try {
      const existingPet = await storage.getPetById(req.params.id);
      if (!existingPet || existingPet.userId !== req.user!.id) {
        return res.status(404).json({ message: "Pet não encontrado" });
      }

      await storage.deletePet(req.params.id);
      res.sendStatus(204);
    } catch (error) {
      console.error("Error deleting pet:", error);
      res.status(500).json({ message: "Erro ao deletar pet" });
    }
  });

  // ==================== EVENTS (AGENDA) ====================

  app.get("/api/events", isAuthenticated, async (req, res) => {
    try {
      const { start, end } = req.query;
      const startDate = start ? new Date(start as string) : undefined;
      const endDate = end ? new Date(end as string) : undefined;
      
      const events = await storage.getEventsByUserId(req.user!.id, startDate, endDate);
      res.json(events);
    } catch (error) {
      console.error("Error fetching events:", error);
      res.status(500).json({ message: "Erro ao buscar eventos" });
    }
  });

  app.get("/api/events/:id", isAuthenticated, async (req, res) => {
    try {
      const event = await storage.getEventById(req.params.id);
      if (!event || event.userId !== req.user!.id) {
        return res.status(404).json({ message: "Evento não encontrado" });
      }
      res.json(event);
    } catch (error) {
      console.error("Error fetching event:", error);
      res.status(500).json({ message: "Erro ao buscar evento" });
    }
  });

  app.post("/api/events", isAuthenticated, async (req, res) => {
    try {
      const parsed = createEventSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Dados inválidos", errors: parsed.error.errors });
      }

      if (parsed.data.petId) {
        const pet = await storage.getPetById(parsed.data.petId);
        if (!pet || pet.userId !== req.user!.id) {
          return res.status(400).json({ message: "Pet não encontrado" });
        }
      }

      const event = await storage.createEvent({
        ...parsed.data,
        userId: req.user!.id,
        startDate: new Date(parsed.data.startDate),
        endDate: parsed.data.endDate ? new Date(parsed.data.endDate) : null,
      });
      res.status(201).json(event);
    } catch (error) {
      console.error("Error creating event:", error);
      res.status(500).json({ message: "Erro ao criar evento" });
    }
  });

  app.patch("/api/events/:id", isAuthenticated, async (req, res) => {
    try {
      const existingEvent = await storage.getEventById(req.params.id);
      if (!existingEvent || existingEvent.userId !== req.user!.id) {
        return res.status(404).json({ message: "Evento não encontrado" });
      }

      const parsed = createEventSchema.partial().safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Dados inválidos", errors: parsed.error.errors });
      }

      const updateData: any = { ...parsed.data };
      if (parsed.data.startDate) updateData.startDate = new Date(parsed.data.startDate);
      if (parsed.data.endDate) updateData.endDate = new Date(parsed.data.endDate);

      const event = await storage.updateEvent(req.params.id, updateData);
      res.json(event);
    } catch (error) {
      console.error("Error updating event:", error);
      res.status(500).json({ message: "Erro ao atualizar evento" });
    }
  });

  app.delete("/api/events/:id", isAuthenticated, async (req, res) => {
    try {
      const existingEvent = await storage.getEventById(req.params.id);
      if (!existingEvent || existingEvent.userId !== req.user!.id) {
        return res.status(404).json({ message: "Evento não encontrado" });
      }

      await storage.deleteEvent(req.params.id);
      res.sendStatus(204);
    } catch (error) {
      console.error("Error deleting event:", error);
      res.status(500).json({ message: "Erro ao deletar evento" });
    }
  });

  // ==================== HABITS ====================

  app.get("/api/habits", isAuthenticated, async (req, res) => {
    try {
      const habits = await storage.getHabitsByUserId(req.user!.id);
      res.json(habits);
    } catch (error) {
      console.error("Error fetching habits:", error);
      res.status(500).json({ message: "Erro ao buscar hábitos" });
    }
  });

  app.get("/api/habits/:id", isAuthenticated, async (req, res) => {
    try {
      const habit = await storage.getHabitById(req.params.id);
      if (!habit || habit.userId !== req.user!.id) {
        return res.status(404).json({ message: "Hábito não encontrado" });
      }
      res.json(habit);
    } catch (error) {
      console.error("Error fetching habit:", error);
      res.status(500).json({ message: "Erro ao buscar hábito" });
    }
  });

  app.post("/api/habits", isAuthenticated, async (req, res) => {
    try {
      const parsed = createHabitSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Dados inválidos", errors: parsed.error.errors });
      }

      if (parsed.data.petId) {
        const pet = await storage.getPetById(parsed.data.petId);
        if (!pet || pet.userId !== req.user!.id) {
          return res.status(400).json({ message: "Pet não encontrado" });
        }
      }

      const habit = await storage.createHabit({
        ...parsed.data,
        userId: req.user!.id,
      });
      res.status(201).json(habit);
    } catch (error) {
      console.error("Error creating habit:", error);
      res.status(500).json({ message: "Erro ao criar hábito" });
    }
  });

  app.patch("/api/habits/:id", isAuthenticated, async (req, res) => {
    try {
      const existingHabit = await storage.getHabitById(req.params.id);
      if (!existingHabit || existingHabit.userId !== req.user!.id) {
        return res.status(404).json({ message: "Hábito não encontrado" });
      }

      const parsed = createHabitSchema.partial().safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Dados inválidos", errors: parsed.error.errors });
      }

      const habit = await storage.updateHabit(req.params.id, parsed.data);
      res.json(habit);
    } catch (error) {
      console.error("Error updating habit:", error);
      res.status(500).json({ message: "Erro ao atualizar hábito" });
    }
  });

  app.delete("/api/habits/:id", isAuthenticated, async (req, res) => {
    try {
      const existingHabit = await storage.getHabitById(req.params.id);
      if (!existingHabit || existingHabit.userId !== req.user!.id) {
        return res.status(404).json({ message: "Hábito não encontrado" });
      }

      await storage.deleteHabit(req.params.id);
      res.sendStatus(204);
    } catch (error) {
      console.error("Error deleting habit:", error);
      res.status(500).json({ message: "Erro ao deletar hábito" });
    }
  });

  // ==================== HABIT ENTRIES ====================

  app.get("/api/habits/:habitId/entries", isAuthenticated, async (req, res) => {
    try {
      const habit = await storage.getHabitById(req.params.habitId);
      if (!habit || habit.userId !== req.user!.id) {
        return res.status(404).json({ message: "Hábito não encontrado" });
      }

      const { start, end } = req.query;
      const entries = await storage.getHabitEntriesByHabitId(
        req.params.habitId,
        start as string,
        end as string
      );
      res.json(entries);
    } catch (error) {
      console.error("Error fetching habit entries:", error);
      res.status(500).json({ message: "Erro ao buscar registros" });
    }
  });

  app.get("/api/habit-entries/today", isAuthenticated, async (req, res) => {
    try {
      const today = new Date().toISOString().split("T")[0];
      const entries = await storage.getHabitEntriesByDate(req.user!.id, today);
      res.json(entries);
    } catch (error) {
      console.error("Error fetching today entries:", error);
      res.status(500).json({ message: "Erro ao buscar registros de hoje" });
    }
  });

  app.post("/api/habit-entries", isAuthenticated, async (req, res) => {
    try {
      const parsed = createHabitEntrySchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Dados inválidos", errors: parsed.error.errors });
      }

      const habit = await storage.getHabitById(parsed.data.habitId);
      if (!habit || habit.userId !== req.user!.id) {
        return res.status(400).json({ message: "Hábito não encontrado" });
      }

      const entry = await storage.createHabitEntry(parsed.data);
      res.status(201).json(entry);
    } catch (error) {
      console.error("Error creating habit entry:", error);
      res.status(500).json({ message: "Erro ao registrar hábito" });
    }
  });

  app.patch("/api/habit-entries/:id", isAuthenticated, async (req, res) => {
    try {
      const parsed = createHabitEntrySchema.partial().safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Dados inválidos", errors: parsed.error.errors });
      }

      const entry = await storage.updateHabitEntry(req.params.id, parsed.data);
      res.json(entry);
    } catch (error) {
      console.error("Error updating habit entry:", error);
      res.status(500).json({ message: "Erro ao atualizar registro" });
    }
  });

  // ==================== HEALTH RECORDS ====================

  app.get("/api/pets/:petId/health", isAuthenticated, async (req, res) => {
    try {
      const pet = await storage.getPetById(req.params.petId);
      if (!pet || pet.userId !== req.user!.id) {
        return res.status(404).json({ message: "Pet não encontrado" });
      }

      const records = await storage.getHealthRecordsByPetId(req.params.petId);
      res.json(records);
    } catch (error) {
      console.error("Error fetching health records:", error);
      res.status(500).json({ message: "Erro ao buscar registros de saúde" });
    }
  });

  app.post("/api/health-records", isAuthenticated, async (req, res) => {
    try {
      const cleanedData = sanitizeNumericFields(cleanEmptyStrings(req.body));
      const parsed = createHealthRecordSchema.safeParse(cleanedData);
      if (!parsed.success) {
        return res.status(400).json({ message: "Dados inválidos", errors: parsed.error.errors });
      }

      const pet = await storage.getPetById(parsed.data.petId);
      if (!pet || pet.userId !== req.user!.id) {
        return res.status(400).json({ message: "Pet não encontrado" });
      }

      const record = await storage.createHealthRecord(parsed.data);

      if (parsed.data.nextDueDate) {
        await storage.createReminder({
          userId: req.user!.id,
          healthRecordId: record.id,
          title: `Lembrete: ${parsed.data.title}`,
          message: `Próxima data para ${parsed.data.title} do pet ${pet.name}`,
          reminderDate: new Date(parsed.data.nextDueDate),
        });
      }

      res.status(201).json(record);
    } catch (error) {
      console.error("Error creating health record:", error);
      res.status(500).json({ message: "Erro ao criar registro de saúde" });
    }
  });

  app.patch("/api/health-records/:id", isAuthenticated, async (req, res) => {
    try {
      const existingRecord = await storage.getHealthRecordById(req.params.id);
      if (!existingRecord) {
        return res.status(404).json({ message: "Registro não encontrado" });
      }

      const pet = await storage.getPetById(existingRecord.petId);
      if (!pet || pet.userId !== req.user!.id) {
        return res.status(404).json({ message: "Registro não encontrado" });
      }

      const cleanedData = sanitizeNumericFields(cleanEmptyStrings(req.body));
      const parsed = createHealthRecordSchema.partial().safeParse(cleanedData);
      if (!parsed.success) {
        return res.status(400).json({ message: "Dados inválidos", errors: parsed.error.errors });
      }

      const record = await storage.updateHealthRecord(req.params.id, parsed.data);
      res.json(record);
    } catch (error) {
      console.error("Error updating health record:", error);
      res.status(500).json({ message: "Erro ao atualizar registro" });
    }
  });

  app.delete("/api/health-records/:id", isAuthenticated, async (req, res) => {
    try {
      const existingRecord = await storage.getHealthRecordById(req.params.id);
      if (!existingRecord) {
        return res.status(404).json({ message: "Registro não encontrado" });
      }

      const pet = await storage.getPetById(existingRecord.petId);
      if (!pet || pet.userId !== req.user!.id) {
        return res.status(404).json({ message: "Registro não encontrado" });
      }

      await storage.deleteHealthRecord(req.params.id);
      res.sendStatus(204);
    } catch (error) {
      console.error("Error deleting health record:", error);
      res.status(500).json({ message: "Erro ao deletar registro" });
    }
  });

  // ==================== REMINDERS ====================

  app.get("/api/reminders", isAuthenticated, async (req, res) => {
    try {
      const reminders = await storage.getRemindersByUserId(req.user!.id);
      res.json(reminders);
    } catch (error) {
      console.error("Error fetching reminders:", error);
      res.status(500).json({ message: "Erro ao buscar lembretes" });
    }
  });

  app.get("/api/reminders/unread", isAuthenticated, async (req, res) => {
    try {
      const reminders = await storage.getUnreadReminders(req.user!.id);
      res.json(reminders);
    } catch (error) {
      console.error("Error fetching unread reminders:", error);
      res.status(500).json({ message: "Erro ao buscar lembretes" });
    }
  });

  app.patch("/api/reminders/:id/read", isAuthenticated, async (req, res) => {
    try {
      await storage.markReminderAsRead(req.params.id);
      res.sendStatus(200);
    } catch (error) {
      console.error("Error marking reminder as read:", error);
      res.status(500).json({ message: "Erro ao marcar lembrete" });
    }
  });

  // ==================== FEEDING CALCULATOR ====================

  app.get("/api/pets/:petId/feeding", isAuthenticated, async (req, res) => {
    try {
      const pet = await storage.getPetById(req.params.petId);
      if (!pet || pet.userId !== req.user!.id) {
        return res.status(404).json({ message: "Pet não encontrado" });
      }

      const profile = await storage.getFeedingProfileByPetId(req.params.petId);
      res.json(profile || null);
    } catch (error) {
      console.error("Error fetching feeding profile:", error);
      res.status(500).json({ message: "Erro ao buscar perfil de alimentação" });
    }
  });

  app.post("/api/pets/:petId/feeding", isAuthenticated, async (req, res) => {
    try {
      const pet = await storage.getPetById(req.params.petId);
      if (!pet || pet.userId !== req.user!.id) {
        return res.status(404).json({ message: "Pet não encontrado" });
      }

      const parsed = createFeedingProfileSchema.safeParse({
        ...req.body,
        petId: req.params.petId,
      });
      if (!parsed.success) {
        return res.status(400).json({ message: "Dados inválidos", errors: parsed.error.errors });
      }

      const existingProfile = await storage.getFeedingProfileByPetId(req.params.petId);
      
      if (existingProfile) {
        const profile = await storage.updateFeedingProfile(existingProfile.id, parsed.data);
        return res.json(profile);
      }

      const profile = await storage.createFeedingProfile(parsed.data);
      res.status(201).json(profile);
    } catch (error) {
      console.error("Error saving feeding profile:", error);
      res.status(500).json({ message: "Erro ao salvar perfil de alimentação" });
    }
  });

  app.post("/api/calculate-food", isAuthenticated, async (req, res) => {
    try {
      const { petId, weight, activityLevel, age, species } = req.body;

      if (!weight || !activityLevel || !species) {
        return res.status(400).json({ message: "Dados incompletos" });
      }

      const weightNum = parseFloat(weight);
      const ageNum = age ? parseFloat(age) : 2;

      let rer = 70 * Math.pow(weightNum, 0.75);

      let multiplier = 1.0;
      if (species === "dog") {
        if (activityLevel === "low") multiplier = 1.2;
        else if (activityLevel === "medium") multiplier = 1.4;
        else if (activityLevel === "high") multiplier = 1.8;
        
        if (ageNum < 1) multiplier *= 2;
        else if (ageNum > 7) multiplier *= 0.9;
      } else {
        if (activityLevel === "low") multiplier = 1.0;
        else if (activityLevel === "medium") multiplier = 1.2;
        else if (activityLevel === "high") multiplier = 1.4;
        
        if (ageNum < 1) multiplier *= 2.5;
        else if (ageNum > 10) multiplier *= 0.9;
      }

      const dailyCalories = Math.round(rer * multiplier);
      const caloriesPerGram = species === "dog" ? 3.5 : 3.8;
      const dailyGrams = Math.round(dailyCalories / caloriesPerGram);
      const mealsPerDay = ageNum < 1 ? 3 : 2;
      const gramsPerMeal = Math.round(dailyGrams / mealsPerDay);

      res.json({
        dailyCalories,
        dailyGrams,
        mealsPerDay,
        gramsPerMeal,
        recommendations: [
          `Divida a porção diária de ${dailyGrams}g em ${mealsPerDay} refeições`,
          `Cada refeição deve ter aproximadamente ${gramsPerMeal}g`,
          "Sempre deixe água fresca disponível",
          "Ajuste a quantidade conforme a resposta do pet",
        ],
      });
    } catch (error) {
      console.error("Error calculating food:", error);
      res.status(500).json({ message: "Erro ao calcular ração" });
    }
  });

  // ==================== DASHBOARD ====================

  app.get("/api/dashboard", isAuthenticated, async (req, res) => {
    try {
      const userId = req.user!.id;
      
      const pets = await storage.getPetsByUserId(userId);
      
      const today = new Date();
      const weekStart = new Date(today);
      weekStart.setDate(today.getDate() - today.getDay());
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 7);
      
      const events = await storage.getEventsByUserId(userId, weekStart, weekEnd);
      
      const habits = await storage.getHabitsByUserId(userId);
      const todayStr = today.toISOString().split("T")[0];
      const todayEntries = await storage.getHabitEntriesByDate(userId, todayStr);
      
      const unreadReminders = await storage.getUnreadReminders(userId);
      
      const upcomingEvents = events
        .filter(e => new Date(e.startDate) >= today)
        .slice(0, 5);
      
      const completedToday = todayEntries.filter(e => e.completed).length;
      const totalHabits = habits.filter(h => h.isActive).length;

      res.json({
        pets,
        upcomingEvents,
        habits: habits.filter(h => h.isActive),
        todayProgress: {
          completed: completedToday,
          total: totalHabits,
          percentage: totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0,
        },
        reminders: unreadReminders.slice(0, 5),
        stats: {
          totalPets: pets.length,
          totalEvents: events.length,
          totalHabits: habits.length,
        },
      });
    } catch (error) {
      console.error("Error fetching dashboard:", error);
      res.status(500).json({ message: "Erro ao carregar dashboard" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
