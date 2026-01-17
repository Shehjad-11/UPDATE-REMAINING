// Simple in-memory database for development
// In production, this would be replaced with a real database like Supabase, Firebase, or PostgreSQL

import { Project, Application } from './types';
import { CompanyProfile, DeveloperProfile } from './auth';

// In-memory storage
let projects: Project[] = [];
let applications: Application[] = [];
let users: (CompanyProfile | DeveloperProfile)[] = [];

// Initialize with mock data
export function initializeDatabase() {
  // Import initial data
  const { projects: initialProjects, applications: initialApplications } = require('./data');
  const { mockUsers } = require('./auth');
  
  projects = [...initialProjects];
  applications = [...initialApplications];
  users = [...mockUsers];
}

// Project operations
export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectById(id: string): Project | undefined {
  return projects.find(p => p.id === id);
}

export function getProjectsByCompany(companyId: string): Project[] {
  return projects.filter(p => p.company.id === companyId);
}

export function createProject(projectData: Omit<Project, 'id' | 'applicantsCount' | 'shortlistedCount'>): Project {
  const newProject: Project = {
    ...projectData,
    id: `proj-${Date.now()}`,
    applicantsCount: 0,
    shortlistedCount: 0,
  };
  
  projects.push(newProject);
  return newProject;
}

export function updateProject(id: string, updates: Partial<Project>): Project | null {
  const index = projects.findIndex(p => p.id === id);
  if (index === -1) return null;
  
  projects[index] = { ...projects[index], ...updates };
  return projects[index];
}

export function deleteProject(id: string): boolean {
  const index = projects.findIndex(p => p.id === id);
  if (index === -1) return false;
  
  projects.splice(index, 1);
  // Also remove related applications
  applications = applications.filter(a => a.project.id !== id);
  return true;
}

// Application operations
export function getAllApplications(): Application[] {
  return applications;
}

export function getApplicationsByDeveloper(developerId: string): Application[] {
  return applications.filter(a => a.developer.id === developerId);
}

export function getApplicationsByProject(projectId: string): Application[] {
  return applications.filter(a => a.project.id === projectId);
}

export function createApplication(applicationData: Omit<Application, 'id'>): Application {
  const newApplication: Application = {
    ...applicationData,
    id: `app-${Date.now()}`,
  };
  
  applications.push(newApplication);
  
  // Update project applicant count
  const project = projects.find(p => p.id === applicationData.project.id);
  if (project) {
    project.applicantsCount += 1;
  }
  
  return newApplication;
}

export function updateApplication(id: string, updates: Partial<Application>): Application | null {
  const index = applications.findIndex(a => a.id === id);
  if (index === -1) return null;
  
  const oldStatus = applications[index].status;
  applications[index] = { ...applications[index], ...updates };
  
  // Update project shortlisted count if status changed to shortlisted
  if (oldStatus !== 'Shortlisted' && updates.status === 'Shortlisted') {
    const project = projects.find(p => p.id === applications[index].project.id);
    if (project) {
      project.shortlistedCount += 1;
    }
  }
  
  return applications[index];
}

// User operations
export function getAllUsers(): (CompanyProfile | DeveloperProfile)[] {
  return users;
}

export function getUserById(id: string): CompanyProfile | DeveloperProfile | undefined {
  return users.find(u => u.id === id);
}

export function getAllDevelopers(): DeveloperProfile[] {
  return users.filter(u => u.role === 'developer') as DeveloperProfile[];
}

export function getAllCompanies(): CompanyProfile[] {
  return users.filter(u => u.role === 'company') as CompanyProfile[];
}

export function createUser(userData: any): CompanyProfile | DeveloperProfile {
  const newUser = {
    ...userData,
    id: `user-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  
  users.push(newUser as CompanyProfile | DeveloperProfile);
  return newUser as CompanyProfile | DeveloperProfile;
}

export function updateUser(id: string, updates: Partial<CompanyProfile | DeveloperProfile>): CompanyProfile | DeveloperProfile | null {
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return null;
  
  const updatedUser = { ...users[index], ...updates } as CompanyProfile | DeveloperProfile;
  users[index] = updatedUser;
  return updatedUser;
}

// Search and filter operations
export function searchProjects(filters: {
  skills?: string[];
  budgetMin?: number;
  budgetMax?: number;
  status?: string;
  company?: string;
}): Project[] {
  return projects.filter(project => {
    if (filters.skills && filters.skills.length > 0) {
      const hasMatchingSkill = filters.skills.some((skill: string) => 
        project.skills.some((projectSkill: string) => 
          projectSkill.toLowerCase().includes(skill.toLowerCase())
        )
      );
      if (!hasMatchingSkill) return false;
    }
    
    if (filters.budgetMin && project.compensation.winner < filters.budgetMin) {
      return false;
    }
    
    if (filters.budgetMax && project.compensation.winner > filters.budgetMax) {
      return false;
    }
    
    if (filters.status && project.status !== filters.status) {
      return false;
    }
    
    if (filters.company && !project.company.name.toLowerCase().includes(filters.company.toLowerCase())) {
      return false;
    }
    
    return true;
  });
}

export function searchDevelopers(filters: {
  skills?: string[];
  experience?: string;
  availability?: string;
  hourlyRateMin?: number;
  hourlyRateMax?: number;
}): DeveloperProfile[] {
  const developers = getAllDevelopers();
  
  return developers.filter(developer => {
    if (filters.skills && filters.skills.length > 0) {
      const hasMatchingSkill = filters.skills.some((skill: string) => 
        developer.skills.some((devSkill: string) => 
          devSkill.toLowerCase().includes(skill.toLowerCase())
        )
      );
      if (!hasMatchingSkill) return false;
    }
    
    if (filters.experience && !developer.experience.toLowerCase().includes(filters.experience.toLowerCase())) {
      return false;
    }
    
    if (filters.availability && developer.availability !== filters.availability) {
      return false;
    }
    
    if (filters.hourlyRateMin && developer.hourlyRate && developer.hourlyRate < filters.hourlyRateMin) {
      return false;
    }
    
    if (filters.hourlyRateMax && developer.hourlyRate && developer.hourlyRate > filters.hourlyRateMax) {
      return false;
    }
    
    return true;
  });
}

// Statistics
export function getCompanyStats(companyId: string) {
  const companyProjects = getProjectsByCompany(companyId);
  const totalApplications = companyProjects.reduce((sum, project) => sum + project.applicantsCount, 0);
  const totalBudget = companyProjects.reduce((sum, project) => sum + project.compensation.winner, 0);
  const completedProjects = companyProjects.filter(p => p.status === 'Completed').length;
  
  return {
    activeProjects: companyProjects.filter(p => p.status === 'Open').length,
    totalProjects: companyProjects.length,
    totalApplications,
    totalBudget,
    completedProjects,
    successRate: companyProjects.length > 0 ? Math.round((completedProjects / companyProjects.length) * 100) : 0,
  };
}

export function getDeveloperStats(developerId: string) {
  const developerApplications = getApplicationsByDeveloper(developerId);
  const selectedApplications = developerApplications.filter(a => a.status === 'Selected');
  const shortlistedApplications = developerApplications.filter(a => a.status === 'Shortlisted');
  
  // Calculate earnings (mock calculation)
  const earnings = selectedApplications.reduce((sum, app) => sum + (app.project.compensation.winner * 0.8), 0);
  
  return {
    totalApplications: developerApplications.length,
    shortlisted: shortlistedApplications.length,
    selected: selectedApplications.length,
    earnings: Math.round(earnings),
    successRate: developerApplications.length > 0 ? Math.round((selectedApplications.length / developerApplications.length) * 100) : 0,
  };
}

// Initialize database on import
initializeDatabase();