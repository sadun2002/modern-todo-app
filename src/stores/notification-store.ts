import { create } from "zustand";

export interface Notification {
  id: string;
  type: "task" | "comment" | "reminder" | "team" | "alert";
  title: string;
  message: string;
  time: string;
  read: boolean;
  createdAt: number;
}

interface NotificationState {
  notifications: Notification[];
  activeTab: "all" | "unread" | "tasks" | "comments";

  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  setActiveTab: (tab: NotificationState["activeTab"]) => void;
  getFiltered: () => Notification[];
  unreadCount: () => number;
}



export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],
  activeTab: "all",

  markAsRead: (id) => {
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    }));
  },

  markAllAsRead: () => {
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    }));
  },

  setActiveTab: (tab) => set({ activeTab: tab }),

  getFiltered: () => {
    const { notifications, activeTab } = get();
    switch (activeTab) {
      case "unread":
        return notifications.filter((n) => !n.read);
      case "tasks":
        return notifications.filter((n) => n.type === "task" || n.type === "reminder");
      case "comments":
        return notifications.filter((n) => n.type === "comment");
      default:
        return notifications;
    }
  },

  unreadCount: () => {
    return get().notifications.filter((n) => !n.read).length;
  },
}));
