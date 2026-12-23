import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  deleteDoc,
  query,
  orderBy,
  getDoc,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { Resource, Booking, Ticket, Notification } from "../types";

const DEMO_RESOURCES: Resource[] = [
  {
    id: "res-hall-a1",
    name: "Auditorium A-101",
    type: "LECTURE_HALL",
    capacity: 220,
    location: "Main Academic Block, Floor 1",
    availability: "Mon–Fri 08:00–20:00",
    status: "ACTIVE",
  },
  {
    id: "res-lab-cs2",
    name: "Systems Engineering Lab 02",
    type: "LAB",
    capacity: 48,
    location: "Computing Wing, Floor 3",
    availability: "Mon–Sat 08:30–21:00",
    status: "ACTIVE",
  },
  {
    id: "res-meet-b4",
    name: "Innovation Room B-404",
    type: "MEETING_ROOM",
    capacity: 14,
    location: "Library Annex, Floor 4",
    availability: "Daily 09:00–19:00",
    status: "ACTIVE",
  },
  {
    id: "res-eq-proj",
    name: "Portable 4K Laser Projector",
    type: "EQUIPMENT",
    capacity: 1,
    location: "AV Storage Room C-02",
    availability: "Mon–Fri 08:00–18:00",
    status: "ACTIVE",
  },
];

const DEMO_BOOKINGS: Booking[] = [
  {
    id: "bk-1001",
    resourceId: "res-lab-cs2",
    userId: "u-user",
    startTime: "2026-12-24T09:00:00.000Z",
    endTime: "2026-12-24T11:00:00.000Z",
    purpose: "Distributed Systems Lab Session",
    attendees: 36,
    status: "APPROVED",
    createdAt: "2026-12-20T08:00:00.000Z",
  },
];

const DEMO_TICKETS: Ticket[] = [
  {
    id: "tk-2001",
    resourceId: "res-hall-a1",
    location: "Main Academic Block, Floor 1",
    category: "AV_EQUIPMENT",
    description: "Stage HDMI wall port drops signal intermittently.",
    priority: "HIGH",
    status: "OPEN",
    reporterId: "u-user",
    images: [],
    createdAt: "2026-12-21T10:30:00.000Z",
  },
];

const DEMO_NOTIFICATIONS: Notification[] = [
  {
    id: "nt-3001",
    userId: "u-user",
    title: "Booking Confirmed",
    message: "Systems Engineering Lab 02 reservation approved.",
    type: "BOOKING",
    read: false,
    createdAt: "2026-12-22T09:15:00.000Z",
  },
];

interface DemoStore {
  resources: Resource[];
  bookings: Booking[];
  tickets: Ticket[];
  notifications: Notification[];
}

const memoryStore: DemoStore = {
  resources: [...DEMO_RESOURCES],
  bookings: [...DEMO_BOOKINGS],
  tickets: [...DEMO_TICKETS],
  notifications: [...DEMO_NOTIFICATIONS],
};

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function resetDemoStore(): void {
  memoryStore.resources = [...DEMO_RESOURCES];
  memoryStore.bookings = [...DEMO_BOOKINGS];
  memoryStore.tickets = [...DEMO_TICKETS];
  memoryStore.notifications = [...DEMO_NOTIFICATIONS];
}

export const apiService = {
  // Resources
  async getResources(): Promise<Resource[]> {
    if (!db) return [...memoryStore.resources];
    const querySnapshot = await getDocs(collection(db, "resources"));
    return querySnapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Resource);
  },

  async createResource(resource: Partial<Resource>): Promise<Resource> {
    if (!db) {
      const created: Resource = {
        id: makeId("res"),
        name: resource.name || "Untitled Resource",
        type: resource.type || "MEETING_ROOM",
        capacity: resource.capacity ?? 1,
        location: resource.location || "Campus",
        availability: resource.availability || "Mon–Fri 08:00–18:00",
        status: resource.status || "ACTIVE",
      };
      memoryStore.resources.unshift(created);
      return created;
    }
    const docRef = await addDoc(collection(db, "resources"), resource);
    const newDoc = await getDoc(docRef);
    return { id: newDoc.id, ...newDoc.data() } as Resource;
  },

  async searchResources(queryStr: string): Promise<Resource[]> {
    const q = queryStr.toLowerCase();
    const resources = await this.getResources();
    return resources.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q),
    );
  },

  // Bookings
  async getBookings(): Promise<Booking[]> {
    if (!db) return [...memoryStore.bookings];
    const querySnapshot = await getDocs(collection(db, "bookings"));
    return querySnapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Booking);
  },

  async createBooking(booking: Partial<Booking>): Promise<Booking> {
    if (!db) {
      const created: Booking = {
        id: makeId("bk"),
        resourceId: booking.resourceId || "",
        userId: booking.userId || "u-user",
        startTime: booking.startTime || new Date().toISOString(),
        endTime: booking.endTime || new Date().toISOString(),
        purpose: booking.purpose || "Reservation",
        attendees: booking.attendees ?? 1,
        status: booking.status || "PENDING",
        createdAt: booking.createdAt || new Date().toISOString(),
      };
      memoryStore.bookings.unshift(created);
      return created;
    }
    const docRef = await addDoc(collection(db, "bookings"), booking);
    const newDoc = await getDoc(docRef);
    return { id: newDoc.id, ...newDoc.data() } as Booking;
  },

  // Tickets
  async getTickets(): Promise<Ticket[]> {
    if (!db) return [...memoryStore.tickets];
    const querySnapshot = await getDocs(collection(db, "tickets"));
    return querySnapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Ticket);
  },

  async createTicket(ticket: Partial<Ticket>): Promise<Ticket> {
    if (!db) {
      const created: Ticket = {
        id: makeId("tk"),
        resourceId: ticket.resourceId || "",
        location: ticket.location || "Campus",
        category: ticket.category || "GENERAL",
        description: ticket.description || "",
        priority: ticket.priority || "MEDIUM",
        status: ticket.status || "OPEN",
        reporterId: ticket.reporterId || "u-user",
        images: ticket.images || [],
        createdAt: ticket.createdAt || new Date().toISOString(),
      };
      memoryStore.tickets.unshift(created);
      return created;
    }
    const docRef = await addDoc(collection(db, "tickets"), ticket);
    const newDoc = await getDoc(docRef);
    return { id: newDoc.id, ...newDoc.data() } as Ticket;
  },

  // Notifications
  async getNotifications(): Promise<Notification[]> {
    if (!db) {
      return [...memoryStore.notifications].sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt),
      );
    }
    const q = query(collection(db, "notifications"), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Notification);
  },

  async createNotification(notification: Partial<Notification>): Promise<Notification> {
    if (!db) {
      const created: Notification = {
        id: makeId("nt"),
        userId: notification.userId || "u-user",
        title: notification.title || "Notification",
        message: notification.message || "",
        type: notification.type || "SYSTEM",
        read: notification.read ?? false,
        createdAt: notification.createdAt || new Date().toISOString(),
      };
      memoryStore.notifications.unshift(created);
      return created;
    }
    const docRef = await addDoc(collection(db, "notifications"), notification);
    const newDoc = await getDoc(docRef);
    return { id: newDoc.id, ...newDoc.data() } as Notification;
  },

  async markNotificationAsRead(id: string): Promise<void> {
    if (!db) {
      const target = memoryStore.notifications.find((n) => n.id === id);
      if (target) target.read = true;
      return;
    }
    const docRef = doc(db, "notifications", id);
    await updateDoc(docRef, { read: true });
  },

  async deleteNotification(id: string): Promise<void> {
    if (!db) {
      memoryStore.notifications = memoryStore.notifications.filter((n) => n.id !== id);
      return;
    }
    const docRef = doc(db, "notifications", id);
    await deleteDoc(docRef);
  },
};
