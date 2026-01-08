export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface BookingData {
  date: Date;
  time: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message?: string;
}

export interface BookingFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}
