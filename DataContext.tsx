
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Car, Booking, BookingStatus, CarStatus, HeroSlide, VerificationRequest, Review, AuditLog, MaintenanceRecord, ContactMessage } from './types';
import { INITIAL_FLEET, INITIAL_BOOKINGS, INITIAL_VERIFICATIONS, CONTACT_INFO } from './constants';

const DEFAULT_SLIDES: HeroSlide[] = []; // Start empty
const INITIAL_REVIEWS: Review[] = []; // Start empty
const DEFAULT_LOGO = "/logo.png";

interface DataContextType {
  cars: Car[];
  bookings: Booking[];
  verificationRequests: VerificationRequest[];
  reviews: Review[];
  auditLogs: AuditLog[];
  blacklistedEmails: string[];
  maintenanceRecords: MaintenanceRecord[];
  contactMessages: ContactMessage[];
  
  // Branding & Company Info
  logoLightUrl: string;
  logoDarkUrl: string;
  companyInfo: typeof CONTACT_INFO;
  updateLogoLight: (url: string) => void;
  updateLogoDark: (url: string) => void;
  updateCompanyInfo: (info: Partial<typeof CONTACT_INFO>) => void;

  // Hero Slides
  heroSlides: HeroSlide[];
  updateHeroSlides: (slides: HeroSlide[]) => void;

  // Car Actions
  addCar: (car: Car) => void;
  updateCar: (id: string, updates: Partial<Car>) => void;
  deleteCar: (id: string) => void;
  
  // Booking Actions
  addBooking: (booking: Booking) => void;
  updateBooking: (id: string, updates: Partial<Booking>) => void;

  // Verification Actions
  addVerificationRequest: (req: VerificationRequest) => void;
  approveVerification: (id: string) => void;
  rejectVerification: (id: string) => void;

  // Review Actions
  addReview: (review: Review) => void;
  
  // Security
  toggleBlacklist: (email: string) => void;
  logAction: (action: string, details: string, category: AuditLog['category']) => void;

  // Maintenance
  addMaintenanceRecord: (record: MaintenanceRecord) => void;
  completeMaintenance: (id: string) => void;

  // Contact
  addContactMessage: (msg: ContactMessage) => void;
  markMessageRead: (id: string) => void;

  // Stats
  getKPIs: () => { revenue: number; activeRentals: number; pendingPickups: number };
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize state from LocalStorage or fall back to INITIAL (Empty) data
  const [cars, setCars] = useState<Car[]>(() => {
    const saved = localStorage.getItem('cr_cars');
    return saved ? JSON.parse(saved) : INITIAL_FLEET;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('cr_bookings');
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });

  const [verificationRequests, setVerificationRequests] = useState<VerificationRequest[]>(() => {
    const saved = localStorage.getItem('cr_verifications');
    return saved ? JSON.parse(saved) : INITIAL_VERIFICATIONS;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('cr_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });
  
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem('cr_audit_logs');
    return saved ? JSON.parse(saved) : [];
  });

  const [blacklistedEmails, setBlacklistedEmails] = useState<string[]>(() => {
    const saved = localStorage.getItem('cr_blacklist');
    return saved ? JSON.parse(saved) : [];
  });

  const [maintenanceRecords, setMaintenanceRecords] = useState<MaintenanceRecord[]>(() => {
    const saved = localStorage.getItem('cr_maintenance');
    return saved ? JSON.parse(saved) : [];
  });

  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(() => {
    const saved = localStorage.getItem('cr_messages');
    return saved ? JSON.parse(saved) : [];
  });

  // Branding State - Dual Logos
  const [logoLightUrl, setLogoLightUrl] = useState<string>(() => {
    return localStorage.getItem('cr_logo_light') || DEFAULT_LOGO;
  });
  
  const [logoDarkUrl, setLogoDarkUrl] = useState<string>(() => {
    return localStorage.getItem('cr_logo_dark') || DEFAULT_LOGO;
  });

  // Company Info State
  const [companyInfo, setCompanyInfo] = useState<typeof CONTACT_INFO>(() => {
    const saved = localStorage.getItem('cr_company_info');
    // Merge with defaults to ensure new fields like social media links exist
    return saved ? { ...CONTACT_INFO, ...JSON.parse(saved) } : CONTACT_INFO;
  });

  // Hero Slides State
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(() => {
    const saved = localStorage.getItem('cr_hero_slides');
    return saved ? JSON.parse(saved) : DEFAULT_SLIDES;
  });

  // Persist to LocalStorage whenever state changes
  useEffect(() => { localStorage.setItem('cr_cars', JSON.stringify(cars)); }, [cars]);
  useEffect(() => { localStorage.setItem('cr_bookings', JSON.stringify(bookings)); }, [bookings]);
  useEffect(() => { localStorage.setItem('cr_verifications', JSON.stringify(verificationRequests)); }, [verificationRequests]);
  useEffect(() => { localStorage.setItem('cr_reviews', JSON.stringify(reviews)); }, [reviews]);
  useEffect(() => { localStorage.setItem('cr_audit_logs', JSON.stringify(auditLogs)); }, [auditLogs]);
  useEffect(() => { localStorage.setItem('cr_blacklist', JSON.stringify(blacklistedEmails)); }, [blacklistedEmails]);
  useEffect(() => { localStorage.setItem('cr_maintenance', JSON.stringify(maintenanceRecords)); }, [maintenanceRecords]);
  useEffect(() => { localStorage.setItem('cr_messages', JSON.stringify(contactMessages)); }, [contactMessages]);
  useEffect(() => { localStorage.setItem('cr_company_info', JSON.stringify(companyInfo)); }, [companyInfo]);

  // Persist Logos and update Favicon (using light logo)
  useEffect(() => {
    localStorage.setItem('cr_logo_light', logoLightUrl);
    localStorage.setItem('cr_logo_dark', logoDarkUrl);
    
    // Update favicon
    const link: HTMLLinkElement | null = document.querySelector("link[rel~='icon']");
    if (link) {
        link.href = logoLightUrl;
    }
  }, [logoLightUrl, logoDarkUrl]);

  // --- ACTIONS ---

  const updateLogoLight = (url: string) => setLogoLightUrl(url);
  const updateLogoDark = (url: string) => setLogoDarkUrl(url);
  const updateCompanyInfo = (info: Partial<typeof CONTACT_INFO>) => {
      const updated = { ...companyInfo, ...info };
      setCompanyInfo(updated);
      logAction('System', 'Updated Company Settings', 'System');
  };

  const updateHeroSlides = (slides: HeroSlide[]) => {
      setHeroSlides(slides);
      localStorage.setItem('cr_hero_slides', JSON.stringify(slides));
  };

  const addCar = (car: Car) => {
    setCars(prev => [...prev, car]);
    logAction('Fleet', `Added new vehicle: ${car.make} ${car.model}`, 'Fleet');
  };

  const updateCar = (id: string, updates: Partial<Car>) => {
    setCars(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
    logAction('Fleet', `Updated vehicle ${id}`, 'Fleet');
  };

  const deleteCar = (id: string) => {
    setCars(prev => prev.filter(c => c.id !== id));
    logAction('Fleet', `Deleted vehicle ${id}`, 'Fleet');
  };

  const addBooking = (booking: Booking) => {
    setBookings(prev => [booking, ...prev]);
    logAction('Booking', `New booking ${booking.id} created`, 'Booking');
  };

  const updateBooking = (id: string, updates: Partial<Booking>) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b));
    logAction('Booking', `Updated booking ${id} status to ${updates.status || 'unchanged'}`, 'Booking');
  };

  const addVerificationRequest = (req: VerificationRequest) => {
    setVerificationRequests(prev => [req, ...prev]);
  };

  const approveVerification = (id: string) => {
    setVerificationRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Approved' } : r));
    logAction('Security', `Approved verification document ${id}`, 'Security');
  };

  const rejectVerification = (id: string) => {
    setVerificationRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Rejected' } : r));
    logAction('Security', `Rejected verification document ${id}`, 'Security');
  };

  const addReview = (review: Review) => {
    setReviews(prev => [review, ...prev]);
  };

  const toggleBlacklist = (email: string) => {
      if (blacklistedEmails.includes(email)) {
          setBlacklistedEmails(prev => prev.filter(e => e !== email));
          logAction('Security', `Removed ${email} from blacklist`, 'Security');
      } else {
          setBlacklistedEmails(prev => [...prev, email]);
          logAction('Security', `Added ${email} to blacklist`, 'Security');
      }
  };

  const logAction = (action: string, details: string, category: AuditLog['category']) => {
      const newLog: AuditLog = {
          id: `log-${Date.now()}`,
          action,
          details,
          adminName: 'Admin', // In real app, get from auth context
          timestamp: new Date().toISOString(),
          category
      };
      setAuditLogs(prev => [newLog, ...prev]);
  };

  const addMaintenanceRecord = (record: MaintenanceRecord) => {
      setMaintenanceRecords(prev => [...prev, record]);
      logAction('Fleet', `Scheduled maintenance for car ${record.carId}`, 'Fleet');
  };

  const completeMaintenance = (id: string) => {
      setMaintenanceRecords(prev => prev.map(r => r.id === id ? {...r, status: 'Completed'} : r));
  };

  const addContactMessage = (msg: ContactMessage) => {
      setContactMessages(prev => [msg, ...prev]);
  };

  const markMessageRead = (id: string) => {
      setContactMessages(prev => prev.map(m => m.id === id ? {...m, read: true} : m));
  };

  const getKPIs = () => {
      const revenue = bookings.reduce((sum, b) => sum + (b.status === BookingStatus.Completed ? b.totalPrice : 0), 0);
      const activeRentals = bookings.filter(b => b.status === BookingStatus.Active).length;
      const pendingPickups = bookings.filter(b => b.status === BookingStatus.Confirmed).length;
      return { revenue, activeRentals, pendingPickups };
  };

  return (
    <DataContext.Provider value={{
      cars, bookings, verificationRequests, reviews, auditLogs, blacklistedEmails, maintenanceRecords, contactMessages,
      logoLightUrl, logoDarkUrl, companyInfo, updateLogoLight, updateLogoDark, updateCompanyInfo,
      heroSlides, updateHeroSlides,
      addCar, updateCar, deleteCar,
      addBooking, updateBooking,
      addVerificationRequest, approveVerification, rejectVerification,
      addReview,
      toggleBlacklist, logAction,
      addMaintenanceRecord, completeMaintenance,
      addContactMessage, markMessageRead,
      getKPIs
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
