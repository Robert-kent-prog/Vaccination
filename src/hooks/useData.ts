import { useState, useEffect } from 'react';
import type { Child, Mother, VaccinationEvent, ComplianceMetrics, DashboardStats, VaccineSchedule } from '../types';

// Mock data generation
const generateMockChildren = (): Child[] => {
  return [
    {
      id: 'child_1',
      name: 'Christine Mumbi',
      dateOfBirth: '2023-06-15',
      gender: 'female',
      motherId: 'mother_1',
      childId: 'CH2023001',
      birthWeight: 3.2,
      gestationalAge: 39,
      medicalFlags: [],
      createdAt: '2023-06-15T00:00:00Z',
      riskLevel: 'low'
    },
    {
      id: 'child_2',
      name: 'Robert Muendo',
      dateOfBirth: '2023-03-22',
      gender: 'male',
      motherId: 'mother_2',
      childId: 'CH2023002',
      birthWeight: 3.5,
      gestationalAge: 40,
      medicalFlags: ['allergic to eggs'],
      createdAt: '2023-03-22T00:00:00Z',
      riskLevel: 'low'
    },
    {
      id: 'child_3',
      name: 'Fridah Naomi',
      dateOfBirth: '2024-01-10',
      gender: 'female',
      motherId: 'mother_3',
      childId: 'CH2024001',
      birthWeight: 2.9,
      gestationalAge: 37,
      medicalFlags: [],
      createdAt: '2024-01-10T00:00:00Z',
      riskLevel: 'low'
    }
  ];
};

const generateMockMothers = (): Mother[] => {
  return [
    {
      id: 'mother_1',
      name: 'Holy Kaviti',
      phone: '+1234567890',
      email: 'sarah.j@email.com',
      address: '123 Community St, District A',
      educationLevel: 'primary',
      preferredCommunication: 'sms',
      children: ['child_1'],
      assignedCHWId: 'chw_1',
      createdAt: '2023-06-15T00:00:00Z',
      consentGiven: false,
      complianceScore: 0
    },
    {
      id: 'mother_2',
      name: 'Blessing Nzembi',
      phone: '0734567891',
      address: '456 Village Rd, District B',
      educationLevel: 'tertiary',
      preferredCommunication: 'email',
      children: ['child_2'],
      assignedCHWId: 'chw_1',
      createdAt: '2025-03-22T00:00:00Z',
      consentGiven: false,
      complianceScore: 0
    },
    {
      id: 'mother_3',
      name: 'Ann Njeri ',
      phone: '0734567892',
      address: '789 Rural Ave, District C',
      educationLevel: 'primary',
      preferredCommunication: 'call',
      children: ['child_3'],
      assignedCHWId: 'chw_2',
      createdAt: '2025-01-10T00:00:00Z',
      consentGiven: false,
      complianceScore: 0
    }
  ];
};

const generateMockVaccinations = (): VaccinationEvent[] => {
  return [
    {
      id: 'vacc_1',
      childId: 'child_1',
      vaccineId: 'bcg',
      vaccineName: 'BCG',
      dateAdministered: '2025-06-16',
      administeredBy: 'chw_1',
      location: 'Community Health Center A',
      batchNumber: 'BCG2025-001',
      manufacturer: 'WHO Supplier',
      verified: true,
      createdAt: '2025-06-16T00:00:00Z',
      parentConsent: false,
      syncStatus: 'synced',
      offlineRecorded: false
    },
    {
      id: 'vacc_2',
      childId: 'child_1',
      vaccineId: 'dpt1',
      vaccineName: 'DPT (1st dose)',
      dateAdministered: '2023-08-15',
      administeredBy: 'chw_1',
      location: 'Community Health Center A',
      batchNumber: 'DPT2023-012',
      manufacturer: 'WHO Supplier',
      verified: true,
      createdAt: '2023-08-15T00:00:00Z',
      parentConsent: false,
      syncStatus: 'synced',
      offlineRecorded: false
    }
  ];
};

const generateMockSchedule = (): VaccineSchedule => {
  return {
    id: 'epi_schedule',
    name: 'WHO EPI Schedule',
    description: 'Standard WHO Expanded Program on Immunization schedule',
    isDefault: true,
    version: '1.0',
    lastUpdated: '2024-01-01',
    vaccines: [
      { id: 'bcg', vaccineName: 'BCG', ageInWeeks: 0, dose: 1, required: true },
      { id: 'dpt1', vaccineName: 'DPT', ageInWeeks: 6, dose: 1, required: true },
      { id: 'dpt2', vaccineName: 'DPT', ageInWeeks: 10, dose: 2, required: true, dependencies: ['dpt1'] },
      { id: 'dpt3', vaccineName: 'DPT', ageInWeeks: 14, dose: 3, required: true, dependencies: ['dpt2'] },
      { id: 'measles1', vaccineName: 'Measles', ageInWeeks: 39, dose: 1, required: true },
      { id: 'measles2', vaccineName: 'Measles', ageInWeeks: 65, dose: 2, required: true, dependencies: ['measles1'] }
    ]
  };
};

export const useData = () => {
  const [children, setChildren] = useState<Child[]>([]);
  const [mothers, setMothers] = useState<Mother[]>([]);
  const [vaccinations, setVaccinations] = useState<VaccinationEvent[]>([]);
  const [schedule, setSchedule] = useState<VaccineSchedule | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    setTimeout(() => {
      setChildren(generateMockChildren());
      setMothers(generateMockMothers());
      setVaccinations(generateMockVaccinations());
      setSchedule(generateMockSchedule());
      setIsLoading(false);
    }, 500);
  }, []);

  const addChild = (child: Omit<Child, 'id' | 'childId' | 'createdAt'>) => {
    const newChild: Child = {
      ...child,
      id: `child_${Date.now()}`,
      childId: `CH${new Date().getFullYear()}${String(children.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString()
    };
    setChildren(prev => [...prev, newChild]);
    return newChild;
  };

  const addMother = (mother: Omit<Mother, 'id' | 'createdAt'>) => {
    const newMother: Mother = {
      ...mother,
      id: `mother_${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setMothers(prev => [...prev, newMother]);
    return newMother;
  };

  const addVaccination = (vaccination: Omit<VaccinationEvent, 'id' | 'createdAt'>) => {
    const newVaccination: VaccinationEvent = {
      ...vaccination,
      id: `vacc_${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setVaccinations(prev => [...prev, newVaccination]);
    return newVaccination;
  };

 const getComplianceMetrics = (childId: string): ComplianceMetrics => {
  const child = children.find(c => c.id === childId);
  const childVaccinations = vaccinations.filter(v => v.childId === childId);
  
  if (!child || !schedule) {
    // Return a proper default object — only once!
    return {
      childId,
      totalVaccines: 0,
      completedVaccines: 0,
      overdueVaccines: 0,
      upcomingVaccines: 0,
      complianceRate: 0,
      riskLevel: 'high',
      predictedMissRate: 0,
      recommendedActions: []
    };
  }

  const birthDate = new Date(child.dateOfBirth);
  const now = new Date();
  const ageInWeeks = Math.floor((now.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24 * 7));
  
  const dueVaccines = schedule.vaccines.filter(v => v.ageInWeeks <= ageInWeeks);
  const completedVaccines = childVaccinations.length;
  const totalVaccines = schedule.vaccines.length;
  const overdueVaccines = Math.max(0, dueVaccines.length - completedVaccines);
  const upcomingVaccines = schedule.vaccines.filter(v => v.ageInWeeks > ageInWeeks && v.ageInWeeks <= ageInWeeks + 4).length;
  
  const complianceRate = dueVaccines.length > 0 ? (completedVaccines / dueVaccines.length) * 100 : 100;
  
  let riskLevel: 'low' | 'medium' | 'high' = 'low';
  if (complianceRate < 50) riskLevel = 'high';
  else if (complianceRate < 80) riskLevel = 'medium';

  return {
    childId,
    totalVaccines,
    completedVaccines,
    overdueVaccines,
    upcomingVaccines,
    complianceRate: Math.round(complianceRate),
    lastVaccinationDate: childVaccinations[childVaccinations.length - 1]?.dateAdministered,
    riskLevel,
    predictedMissRate: 0, // or compute if needed
    recommendedActions: [] // or compute
  };
};

  const getDashboardStats = (): DashboardStats => {
  const totalChildren = children.length;
  const childMetrics = children.map(child => getComplianceMetrics(child.id));
  
  const fullyImmunized = childMetrics.filter(m => m.complianceRate === 100).length;
  const partiallyImmunized = childMetrics.filter(m => m.complianceRate > 0 && m.complianceRate < 100).length;
  const overdue = childMetrics.reduce((sum, m) => sum + m.overdueVaccines, 0);
  const complianceRate = childMetrics.reduce((sum, m) => sum + m.complianceRate, 0) / Math.max(1, totalChildren);
  
  const recentVaccinations = vaccinations.filter(v => {
    const vaccinationDate = new Date(v.dateAdministered);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return vaccinationDate >= weekAgo;
  }).length;

  const coverageByVaccine: { [key: string]: number } = {};
  if (schedule) {
    schedule.vaccines.forEach(vaccine => {
      const vaccinated = vaccinations.filter(v => v.vaccineId === vaccine.id).length;
      coverageByVaccine[vaccine.vaccineName] = totalChildren > 0 ? (vaccinated / totalChildren) * 100 : 0;
    });
  }

  return {
    totalChildren,
    fullyImmunized,
    partiallyImmunized,
    overdue,
    complianceRate: Math.round(complianceRate),
    recentVaccinations,
    activeCHWs: 3,
    coverageByVaccine,
    geographicCoverage: {
      totalAreas: 5,
      coveredAreas: 4,
      highRiskAreas: ['District C']
    },
    trends: {
      weeklyVaccinations: [12, 15, 10, 18, 20, 14, 16],
      monthlyCompliance: [85, 88, 90, 87],
      dropoutRates: { 'DPT1_to_DPT2': 5, 'Measles1_to_Measles2': 8 }
    },
    emergencyAlerts: 2,
    stockAlerts: 1
  };
};

  return {
    children,
    mothers,
    vaccinations,
    schedule,
    isLoading,
    addChild,
    addMother,
    addVaccination,
    getComplianceMetrics,
    getDashboardStats
  };
};