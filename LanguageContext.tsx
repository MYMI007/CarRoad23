
import React, { createContext, useContext, useState } from 'react';

type Language = 'en';

type Translations = {
  [key: string]: {
    [key: string]: string;
  };
};

// English Translations
const dictionary: Translations = {
  en: {
    // Nav & Common
    home: "Home",
    howItWorks: "How it works",
    cars: "Cars",
    support: "Support",
    signIn: "Sign In",
    signOut: "Sign Out",
    dashboard: "Dashboard",
    bookings: "Bookings",
    fleet: "Fleet",
    verification: "Verification",
    incidents: "Incidents",
    settings: "Settings",
    needHelp: "Need Help?",
    
    // Hero & Home
    heroTitle: "Drive Now, Pay Cash Later.",
    heroSubtitle: "Skip the credit card checks. Book premium vehicles instantly and pay with cash when you pick up your keys.",
    findCar: "Find Your Car",
    pickupLoc: "Pickup Location",
    pickupDate: "Pickup Date",
    dropoffDate: "Dropoff Date",
    time: "Time",
    noPrepayment: "No prepayment required",
    mostPopular: "Most Popular Rentals",
    highDemand: "High demand vehicles available for cash booking",
    viewAll: "View All Cars",
    visitOffice: "Visit Our Office",
    getDirections: "Get Directions",
    openingHours: "Opening Hours",
    
    // Steps
    step1Title: "Search & Book",
    step1Desc: "Choose your ideal car and booking dates. No credit card needed online.",
    step2Title: "Verification",
    step2Desc: "Upload your ID and License securely via our dashboard for quick approval.",
    step3Title: "Pickup & Pay Cash",
    step3Desc: "Meet us at the spot, pay the deposit and rental fee in cash, and drive.",

    // Search & Filters
    filters: "Filters",
    maxPrice: "Max Price / Day",
    vehicleClass: "Vehicle Class",
    transmission: "Transmission",
    any: "Any",
    automatic: "Automatic",
    manual: "Manual",
    cashPolicy: "Cash Policy",
    cashPolicyDesc: "All vehicles listed require a cash deposit at pickup.",
    showResults: "Show Results",
    resetFilters: "Reset Filters",
    noCarsFound: "No cars match your filters.",
    
    // Details
    overview: "Overview",
    specs: "Specs",
    reviews: "Reviews",
    vehicleDesc: "Vehicle Description",
    keyFeatures: "Key Features",
    standardRate: "Standard Rate",
    weeklyDeal: "Weekly Deal",
    monthlyDeal: "Monthly Deal",
    cashDeposit: "Cash Deposit",
    duration: "Duration",
    taxesFees: "Taxes & Fees",
    totalCashDue: "Total Cash Due",
    proceedBook: "Proceed to Book",
    paymentInfo: "Payment collected in CASH at pickup counter.",
    
    // Checkout
    detailsRules: "Details & Rules",
    extras: "Extras",
    confirmation: "Confirmation",
    driverDetails: "Driver Details",
    firstName: "First Name",
    lastName: "Last Name",
    email: "Email Address",
    phone: "Phone Number",
    licenseNum: "License Number",
    rentalRules: "Rental Rules & Policy",
    acceptTerms: "I acknowledge that I have read and agree to the Rental Rules.",
    protectionExtras: "Protection & Extras",
    standardIns: "Standard Insurance",
    fullProt: "Full Protection",
    optionalExtras: "Optional Extras",
    gps: "GPS Navigation",
    childSeat: "Child Seat",
    bookingReserved: "Booking Reserved!",
    bookingPendingMsg: "Your reservation is confirmed pending cash payment.",
    printConf: "Print Confirmation",
    backHome: "Back to Home",
    
    // Admin
    totalRevenue: "Total Cash Revenue",
    activeRentals: "Active Rentals",
    pendingPickups: "Pending Pickups",
    newCustomers: "New Customers",
    weeklyRevenue: "Weekly Revenue (Cash)",
    fleetUsage: "Fleet Usage",
    exportCSV: "Export CSV",
    newReservation: "New Reservation",
    addVehicle: "Add Vehicle",
    editPrice: "Edit Price",
    setMaint: "Set Maint.",
    setActive: "Set Active",
    approve: "Approve",
    reject: "Reject",
    viewDoc: "View Document",
    branding: "Branding",
    companyDetails: "Company Details",
    saveChanges: "Save Changes",
    upload: "Upload",
    reset: "Reset"
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language] = useState<Language>('en');

  // Simplified t function always returns English
  const t = (key: string): string => {
    return dictionary['en'][key] || key;
  };

  const isRTL = false;

  return (
    <LanguageContext.Provider value={{ language, setLanguage: () => {}, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
