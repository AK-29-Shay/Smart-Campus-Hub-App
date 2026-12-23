import { describe, it, expect, beforeEach } from "vitest";
import { apiService, resetDemoStore } from "./api";

describe("apiService (demo mode fallback)", () => {
  beforeEach(() => {
    resetDemoStore();
  });

  it("returns seeded resources and supports search", async () => {
    const all = await apiService.getResources();
    expect(all.length).toBeGreaterThanOrEqual(4);

    const labs = await apiService.searchResources("lab");
    expect(labs.length).toBeGreaterThanOrEqual(1);
    expect(labs.every((r) => r.type === "LAB" || r.name.toLowerCase().includes("lab"))).toBe(true);
  });

  it("creates resources, bookings, and tickets in demo mode", async () => {
    const resource = await apiService.createResource({
      name: "Seminar Room D-202",
      type: "MEETING_ROOM",
      capacity: 25,
      location: "Science Block",
    });
    expect(resource.id).toMatch(/^res-/);

    const booking = await apiService.createBooking({
      resourceId: resource.id,
      purpose: "Sprint Review",
      attendees: 10,
    });
    expect(booking.status).toBe("PENDING");

    const ticket = await apiService.createTicket({
      resourceId: resource.id,
      description: "Air conditioner noise",
      priority: "MEDIUM",
    });
    expect(ticket.status).toBe("OPEN");
  });

  it("creates, marks read, and deletes notifications", async () => {
    const created = await apiService.createNotification({
      title: "Test Alert",
      message: "Demo alert created",
      type: "SYSTEM",
    });
    expect(created.read).toBe(false);

    await apiService.markNotificationAsRead(created.id);
    let list = await apiService.getNotifications();
    expect(list.find((n) => n.id === created.id)?.read).toBe(true);

    await apiService.deleteNotification(created.id);
    list = await apiService.getNotifications();
    expect(list.find((n) => n.id === created.id)).toBeUndefined();
  });
});
