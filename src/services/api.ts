import { collection, getDocs, addDoc, updateDoc, doc, deleteDoc, query, orderBy, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { Resource, Booking, Ticket, Notification } from "../types";

export const apiService = {
  // Resources
  async getResources(): Promise<Resource[]> {
    const querySnapshot = await getDocs(collection(db, "resources"));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Resource));
  },

  async createResource(resource: Partial<Resource>): Promise<Resource> {
    const docRef = await addDoc(collection(db, "resources"), resource);
    const newDoc = await getDoc(docRef);
    return { id: newDoc.id, ...newDoc.data() } as Resource;
  },

  async searchResources(queryStr: string): Promise<Resource[]> {
    const resources = await this.getResources();
    return resources.filter(r => 
      r.name.toLowerCase().includes(queryStr.toLowerCase()) ||
      r.location.toLowerCase().includes(queryStr.toLowerCase()) ||
      r.type.toLowerCase().includes(queryStr.toLowerCase())
    );
  },

  // Bookings
  async getBookings(): Promise<Booking[]> {
    const querySnapshot = await getDocs(collection(db, "bookings"));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Booking));
  },

  async createBooking(booking: Partial<Booking>): Promise<Booking> {
    const docRef = await addDoc(collection(db, "bookings"), booking);
    const newDoc = await getDoc(docRef);
    return { id: newDoc.id, ...newDoc.data() } as Booking;
  },

  // Tickets
  async getTickets(): Promise<Ticket[]> {
    const querySnapshot = await getDocs(collection(db, "tickets"));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Ticket));
  },

  async createTicket(ticket: Partial<Ticket>): Promise<Ticket> {
    const docRef = await addDoc(collection(db, "tickets"), ticket);
    const newDoc = await getDoc(docRef);
    return { id: newDoc.id, ...newDoc.data() } as Ticket;
  },

  // Notifications
  async getNotifications(): Promise<Notification[]> {
    const q = query(collection(db, "notifications"), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Notification));
  },

  async createNotification(notification: Partial<Notification>): Promise<Notification> {
    const docRef = await addDoc(collection(db, "notifications"), notification);
    const newDoc = await getDoc(docRef);
    return { id: newDoc.id, ...newDoc.data() } as Notification;
  },

  async markNotificationAsRead(id: string): Promise<void> {
    const docRef = doc(db, "notifications", id);
    await updateDoc(docRef, { read: true });
  },

  async deleteNotification(id: string): Promise<void> {
    const docRef = doc(db, "notifications", id);
    await deleteDoc(docRef);
  }
};
