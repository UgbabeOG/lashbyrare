export type Service = {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
  imageId: string;
};

export type Client = {
  id: string;
  name: string;
  email: string;
  phone: string;
  joinDate: string;
  avatarId: string;
  notes: string;
};

export type Appointment = {
  id: string;
  clientId: string;
  serviceId: string;
  technicianId: string;
  date: string;
  time: string;
  status: 'confirmed' | 'completed' | 'cancelled';
};

export type Technician = {
  id: string;
  name: string;
  specialty: string;
};

export const services: Service[] = [
  { id: '1', name: 'Classic Full Set', description: 'A single extension is applied to a single natural lash. Perfect for a natural, mascara-like look.', price: 120, duration: 90, imageId: 'service-classic' },
  { id: '2', name: 'Hybrid Full Set', description: 'A mix of classic and volume lashes. Offers a fuller look than classic, yet not as dramatic as volume.', price: 150, duration: 120, imageId: 'service-hybrid' },
  { id: '3', name: 'Volume Full Set', description: 'Multiple lightweight extensions are fanned out and applied to a single natural lash for a full, dramatic effect.', price: 180, duration: 150, imageId: 'service-volume' },
  { id: '4', name: 'Lash Lift', description: 'A semi-permanent treatment that gives your natural lashes an illusion of being perfectly curled with added definition.', price: 80, duration: 60, imageId: 'service-lift' },
  { id: '5', name: 'Lash Tint', description: 'Enhance your natural lashes by dyeing them a darker color, typically black or blue-black.', price: 40, duration: 30, imageId: 'service-tint' },
];

export const clients: Client[] = [
  { id: '1', name: 'Jane Doe', email: 'jane.doe@example.com', phone: '555-0101', joinDate: '2023-05-15', avatarId: 'avatar-1', notes: 'Client prefers a very natural look, almost undetectable. Allergic to some adhesives, use the sensitive formula. Mentioned she has a cat named Mittens. Last visit she talked about her upcoming vacation to Italy.' },
  { id: '2', name: 'Emily Smith', email: 'emily.smith@example.com', phone: '555-0102', joinDate: '2023-08-22', avatarId: 'avatar-2', notes: 'Loves dramatic, full volume lashes. Not afraid to go bold. Usually gets the Volume Full Set. Her right eye tends to water a lot during application, so extra care is needed. She is a lawyer and works long hours.' },
  { id: '3', name: 'Samantha Brown', email: 'samantha.brown@example.com', phone: '555-0103', joinDate: '2024-01-10', avatarId: 'avatar-3', notes: 'Prefers Hybrid sets. Wants fullness but not too heavy. Her natural lashes are quite straight. She has a big event coming up (wedding) in June.' },
  { id: '4', name: 'Olivia Wilson', email: 'olivia.wilson@example.com', phone: '555-0104', joinDate: '2024-03-01', avatarId: 'avatar-4', notes: 'First time client. Interested in a lash lift and tint. A bit nervous about the process. Reassure her and explain each step clearly.' },
];

export const technicians: Technician[] = [
  { id: '1', name: 'Alex', specialty: 'Volume & Hybrid' },
  { id: '2', name: 'Jessica', specialty: 'Classic & Lash Lifts' },
];

export const appointments: Appointment[] = [
  { id: '1', clientId: '1', serviceId: '1', technicianId: '2', date: '2024-07-15', time: '10:00 AM', status: 'completed' },
  { id: '2', clientId: '2', serviceId: '3', technicianId: '1', date: '2024-07-16', time: '02:00 PM', status: 'completed' },
  { id: '3', clientId: '3', serviceId: '2', technicianId: '1', date: '2024-07-28', time: '11:00 AM', status: 'confirmed' },
  { id: '4', clientId: '1', serviceId: '1', technicianId: '2', date: '2024-08-05', time: '10:00 AM', status: 'confirmed' },
  { id: '5', clientId: '4', serviceId: '4', technicianId: '2', date: '2024-08-10', time: '01:00 PM', status: 'confirmed' },
];
