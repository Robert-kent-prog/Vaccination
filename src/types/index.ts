/* eslint-disable @typescript-eslint/no-explicit-any */
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'chw' | 'mother' | 'clinic_staff';
  phone?: string;
  profilePhoto?: string;
  createdAt: string;
  isActive: boolean;
  assignedCommunities?: string[];
  mfaEnabled: boolean;
  lastLogin?: string;
  preferences: {
    notifications: boolean;
    language: 'en' | 'es' | 'fr' | 'sw' | 'hi';
    reminderFrequency: 'daily' | 'weekly';
    theme: 'light' | 'dark' | 'high-contrast';
    fontSize: 'small' | 'medium' | 'large';
    voiceAssist: boolean;
  };
  permissions: string[];
  location?: string;
}

export interface Child {
  id: string;
  name: string;
  dateOfBirth: string;
  gender: 'male' | 'female';
  motherId: string;
  childId: string; // Auto-generated unique ID
  birthWeight?: number;
  gestationalAge?: number;
  medicalFlags?: string[];
  profilePhoto?: string;
  createdAt: string;
  guardianContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
  biometricId?: string;
  nationalId?: string;
  location?: string;
  riskLevel: 'low' | 'medium' | 'high';
  aiPredictions?: {
    missNextDose: number; // probability 0-1
    optimalOutreachTime: string;
    recommendedActions: string[];
  };
}

export interface Mother {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address: string;
  educationLevel?: 'none' | 'primary' | 'secondary' | 'tertiary';
  literacyLevel?: 'low' | 'medium' | 'high';
  preferredCommunication: 'sms' | 'email' | 'call' | 'whatsapp' | 'voice';
  nationalId?: string;
  healthInsuranceId?: string;
  children: string[]; // Child IDs
  assignedCHWId?: string;
  createdAt: string;
  consentGiven: boolean;
  consentDate?: string;
location?: string;
  familyGroup?: string;
  complianceScore: number;
  badges?: string[];
}

export interface VaccineSchedule {
  id: string;
  name: string;
  description: string;
  vaccines: VaccineScheduleItem[];
  isDefault: boolean;
  country?: string;
  version: string;
  lastUpdated: string;
  catchUpRules?: CatchUpRule[];
}

export interface VaccineScheduleItem {
  id: string;
  vaccineName: string;
  ageInWeeks: number;
  dose: number;
  required: boolean;
  dependencies?: string[]; // Previous vaccine IDs required
  contraindications?: string[];
  sideEffects?: string[];
  manufacturer?: string[];
  storageRequirements?: string;
}

export interface CatchUpRule {
  id: string;
  condition: string;
  adjustmentWeeks: number;
  maxAge: number;
  priority: 'high' | 'medium' | 'low';
}

export interface VaccinationEvent {
  id: string;
  childId: string;
  vaccineId: string;
  vaccineName: string;
  dateAdministered: string;
  timeAdministered?: string;
  administeredBy: string; // User ID
  location: string;
  gpsCoordinates?: {
    latitude: number;
    longitude: number;
  };
  batchNumber?: string;
  manufacturer?: string;
  expiryDate?: string;
  adverseEvents?: string;
  adverseEventSeverity?: 'mild' | 'moderate' | 'severe';
  certificateUrl?: string;
  qrCode?: string;
  verified: boolean;
  createdAt: string;
  photoUrl?: string;
  digitalSignature?: string;
  parentConsent: boolean;
  chwSignature?: string;
  syncStatus: 'synced' | 'pending' | 'conflict';
  offlineRecorded: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'reminder' | 'overdue' | 'alert' | 'achievement' | 'emergency' | 'stock_alert';
  title: string;
  message: string;
  childId?: string;
  vaccineId?: string;
  dueDate?: string;
  read: boolean;
  createdAt: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  channels: ('sms' | 'email' | 'push' | 'voice')[];
  scheduledFor?: string;
  escalated: boolean;
  actionTaken?: string;
  snoozeUntil?: string;
}

export interface ComplianceMetrics {
  childId: string;
  totalVaccines: number;
  completedVaccines: number;
  overdueVaccines: number;
  upcomingVaccines: number;
  complianceRate: number;
  lastVaccinationDate?: string;
  nextDueDate?: string;
  riskLevel: 'low' | 'medium' | 'high';
  predictedMissRate: number;
  recommendedActions: string[];
  badges?: string[];
}

export interface DashboardStats {
  totalChildren: number;
  fullyImmunized: number;
  partiallyImmunized: number;
  overdue: number;
  complianceRate: number;
  recentVaccinations: number;
  activeCHWs?: number;
  coverageByVaccine: { [key: string]: number };
  geographicCoverage: {
    totalAreas: number;
    coveredAreas: number;
    highRiskAreas: string[];
  };
  trends: {
    weeklyVaccinations: number[];
    monthlyCompliance: number[];
    dropoutRates: { [vaccine: string]: number };
  };
  emergencyAlerts: number;
  stockAlerts: number;
}

export interface CHWPerformance {
  chwId: string;
  chwName: string;
  assignedChildren: number;
  vaccinationsThisWeek: number;
  vaccinationsThisMonth: number;
  complianceRate: number;
  followUpSuccess: number;
  averageResponseTime: number; // hours
  coverageArea: string[];
  lastActive: string;
  rating: number;
  badges: string[];
}

export interface EmergencyAlert {
  id: string;
  type: 'outbreak' | 'vaccine_drive' | 'stock_shortage' | 'system_maintenance';
  title: string;
  message: string;
  severity: 'info' | 'warning' | 'critical';
  targetAudience: ('admin' | 'chw' | 'mother' | 'clinic_staff')[];
  geographicScope?: string[];
  createdBy: string;
  createdAt: string;
  expiresAt?: string;
  acknowledged: string[]; // User IDs who acknowledged
  actionRequired: boolean;
  relatedVaccines?: string[];
}

export interface VaccineStock {
  id: string;
  vaccineName: string;
  batchNumber: string;
  manufacturer: string;
  expiryDate: string;
  quantity: number;
  location: string;
  temperature: number;
  lastChecked: string;
  status: 'good' | 'expiring_soon' | 'expired' | 'temperature_breach';
  alerts: string[];
}

export interface Report {
  id: string;
  name: string;
  type: 'standard' | 'custom';
  description: string;
  filters: {
    dateRange?: { start: string; end: string };
    vaccines?: string[];
    ageGroups?: string[];
    locations?: string[];
    chws?: string[];
    riskLevels?: string[];
  };
  schedule?: {
    frequency: 'daily' | 'weekly' | 'monthly';
    recipients: string[];
    nextRun: string;
  };
  format: 'pdf' | 'csv' | 'excel' | 'json';
  createdBy: string;
  createdAt: string;
  lastRun?: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  resource: string;
  resourceId: string;
  changes?: {
    field: string;
    oldValue: any;
    newValue: any;
  }[];
  timestamp: string;
  ipAddress: string;
  userAgent: string;
  location?: string;
  justification?: string;
  severity: 'low' | 'medium' | 'high';
}

export interface GeospatialData {
  childrenByLocation: {
    latitude: number;
    longitude: number;
    count: number;
    complianceRate: number;
    riskLevel: 'low' | 'medium' | 'high';
  }[];
  vaccinationSites: {
    id: string;
    name: string;
    latitude: number;
    longitude: number;
    type: 'clinic' | 'hospital' | 'mobile' | 'outreach';
    capacity: number;
    services: string[];
    operatingHours: string;
    contact: string;
  }[];
  chwCoverage: {
    chwId: string;
    chwName: string;
    coverageArea: {
      latitude: number;
      longitude: number;
    }[];
    assignedChildren: number;
    performance: number;
  }[];
}

// Add to your types.ts file
export interface ProfileUpdateData {
  name: string;
  email: string;
  phone?: string;
  location?: string;
}

export interface UserPreferences {
  notifications: boolean;
  language: 'en' | 'sw' | 'es' | 'fr' | 'hi';
  reminderFrequency: 'daily' | 'weekly' | 'monthly';
  theme: 'light' | 'dark' | 'high-contrast';
  fontSize: 'small' | 'medium' | 'large';
  voiceAssist: boolean;
}


export interface OfflineData {
  lastSync: string;
  pendingChanges: {
    type: 'create' | 'update' | 'delete';
    resource: string;
    data: any;
    timestamp: string;
  }[];
  conflicts: {
    id: string;
    resource: string;
    localData: any;
    serverData: any;
    timestamp: string;
  }[];
}

export interface SystemSettings {
  id: string;
  category: 'general' | 'notifications' | 'security' | 'integrations';
  key: string;
  value: any;
  description: string;
  updatedBy: string;
  updatedAt: string;
  environment: 'development' | 'staging' | 'production';
}