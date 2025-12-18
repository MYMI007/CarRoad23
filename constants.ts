
import { Car, CarStatus, Transmission, FuelType, Booking, BookingStatus, User } from './types';

export const CONTACT_INFO = {
  phone1: "+964 750 497 8082",
  phone2: "+964 750 424 2392",
  email: "carroad1990@gmail.com",
  whatsappLink: "https://wa.me/9647504978082",
  address: "Erbil, Iraq",
  addressCoordinates: "36.187413, 43.970336",
  mapEmbedUrl: "https://maps.google.com/maps?q=36.187413296433185,43.970335703032724&t=&z=15&ie=UTF8&iwloc=&output=embed",
  googleMapLink: "https://www.google.com/maps/search/?api=1&query=36.187413296433185,43.970335703032724",
  // Social Media Links
  facebookLink: "https://facebook.com",
  instagramLink: "https://instagram.com",
  twitterLink: "https://twitter.com",
  tiktokLink: "https://tiktok.com"
};

export const LOCATIONS = [
  "Erbil International Airport (EBL)",
  "Family Mall",
  "Majidi Mall",
  "Empire World",
  "Erbil Citadel (Qalat)",
  "Dream City",
  "Ankawa District",
  "Gulan Street",
  "100 Meter Street",
  "Tablo Mall"
];

export const RENTAL_RULES = [
  { title: "Documents Required", desc: "Original Passport/ID and a valid Driving License are mandatory at pickup. Digital copies are not accepted." },
  { title: "Cash Payment Only", desc: "Total rental fee + Security Deposit must be paid in CASH (USD or IQD) upon vehicle handover. No credit cards accepted." },
  { title: "Security Deposit", desc: "A refundable cash deposit is required. It will be returned immediately upon safe return of the vehicle." },
  { title: "Age Requirement", desc: "Driver must be at least 21 years old with a license held for minimum 1 year." },
  { title: "Fuel Policy", desc: "Same-to-Same. The vehicle must be returned with the same fuel level as received." },
  { title: "Mileage Limit", desc: "Excess mileage will be charged at $0.50 per km over the agreed limit." },
  { title: "Geographic Limits", desc: "Vehicle must remain within the Kurdistan Region unless a special permit is authorized by admin." }
];

// Production Mode: Start with empty arrays
export const INITIAL_FLEET: Car[] = [];
export const INITIAL_BOOKINGS: Booking[] = [];
export const INITIAL_VERIFICATIONS = [];
