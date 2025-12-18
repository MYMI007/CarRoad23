import React, { createContext, useContext, useState } from 'react';
import { LOCATIONS } from './constants';

interface BookingContextType {
  pickupLocation: string;
  setPickupLocation: (v: string) => void;
  pickupDate: string;
  setPickupDate: (v: string) => void;
  pickupTime: string;
  setPickupTime: (v: string) => void;
  dropoffDate: string;
  setDropoffDate: (v: string) => void;
  durationDays: number;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Helpers
  const formatDate = (date: Date) => date.toISOString().split('T')[0];
  
  // Default: Tomorrow
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  // Default: 3 Days after tomorrow
  const threeDaysLater = new Date(tomorrow);
  threeDaysLater.setDate(threeDaysLater.getDate() + 3);

  const [pickupLocation, setPickupLocation] = useState(LOCATIONS[0]);
  const [pickupDate, setPickupDate] = useState(formatDate(tomorrow));
  const [pickupTime, setPickupTime] = useState("10:00");
  const [dropoffDate, setDropoffDate] = useState(formatDate(threeDaysLater));

  // Calculate duration
  const start = new Date(pickupDate);
  const end = new Date(dropoffDate);
  const diffTime = end.getTime() - start.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
  
  // Ensure minimum 1 day
  const durationDays = diffDays > 0 ? diffDays : 1;

  return (
    <BookingContext.Provider value={{
      pickupLocation, setPickupLocation,
      pickupDate, setPickupDate,
      pickupTime, setPickupTime,
      dropoffDate, setDropoffDate,
      durationDays
    }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBooking must be used within BookingProvider");
  return context;
};