import { Ticket } from '../types';

const STORAGE_KEY = 'parking_tickets';

export function getAllTickets(): Ticket[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading tickets from localStorage:', error);
    return [];
  }
}

export function saveTicket(ticket: Ticket): void {
  try {
    const tickets = getAllTickets();
    tickets.push(ticket);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
  } catch (error) {
    console.error('Error saving ticket to localStorage:', error);
  }
}

export function getTicket(id: string): Ticket | null {
  try {
    const tickets = getAllTickets();
    return tickets.find(ticket => ticket.id === id) || null;
  } catch (error) {
    console.error('Error getting ticket from localStorage:', error);
    return null;
  }
}

export function removeTicket(id: string): void {
  try {
    const tickets = getAllTickets();
    const filtered = tickets.filter(ticket => ticket.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error removing ticket from localStorage:', error);
  }
}
