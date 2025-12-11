import { create } from 'zustand';

interface Ticket {
  id: string;
  number: number;
  service: string;
  name?: string;
  phone?: string;
  waitTime: number;
  createdAt: Date;
}

interface Settings {
  maxQueueSize: number;
  defaultServiceTime: number;
  smsNotifications: boolean;
  soundNotifications: boolean;
  displayRefreshRate: number;
  showEstimatedWaitTime: boolean;
}

interface QueueStore {
  queue: Ticket[];
  currentlyServing: Ticket | null;
  servedToday: number;
  averageWaitTime: number;
  settings: Settings;
  addToQueue: (ticket: Omit<Ticket, 'id' | 'createdAt'>) => void;
  removeFromQueue: (id: string) => void;
  callNext: () => void;
  updateSettings: (newSettings: Partial<Settings>) => void;
}

export const useQueue = create<QueueStore>((set) => ({
  queue: [],
  currentlyServing: null,
  servedToday: 0,
  averageWaitTime: 0,
  settings: {
    maxQueueSize: 50,
    defaultServiceTime: 10,
    smsNotifications: false,
    soundNotifications: true,
    displayRefreshRate: 10,
    showEstimatedWaitTime: true,
  },
  
  addToQueue: (ticket) => {
    set((state) => {
      if (state.queue.length >= state.settings.maxQueueSize) {
        alert('Queue is full!');
        return state;
      }
      
      const newTicket: Ticket = {
        ...ticket,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date(),
      };
      
      return {
        queue: [...state.queue, newTicket],
        averageWaitTime: calculateAverageWaitTime([...state.queue, newTicket]),
      };
    });
  },
  
  removeFromQueue: (id) => {
    set((state) => ({
      queue: state.queue.filter((ticket) => ticket.id !== id),
    }));
  },
  
  callNext: () => {
    set((state) => {
      if (state.queue.length === 0) return state;
      
      const [nextTicket, ...remainingQueue] = state.queue;
      
      return {
        queue: remainingQueue,
        currentlyServing: nextTicket,
        servedToday: state.servedToday + 1,
      };
    });
  },
  
  updateSettings: (newSettings) => {
    set((state) => ({
      settings: { ...state.settings, ...newSettings },
    }));
  },
}));

function calculateAverageWaitTime(queue: Ticket[]): number {
  if (queue.length === 0) return 0;
  return Math.round(queue.reduce((acc, ticket) => acc + ticket.waitTime, 0) / queue.length);
}