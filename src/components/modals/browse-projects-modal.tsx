'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, DollarSign, Users, Building2, Filter, X, Eye, Heart } from 'lucide-react';
import { searchProjects, getAllProjects, createApplication } from '@/lib/database';
import { Project } from '@/lib/types';
import { getCurrentUser, isDeveloper } from '@/lib/auth';

interface BrowseProjectsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BrowseProjectsModal({ open, onOpenChange }: BrowseProjectsModalProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [filters, setFilters] = useState({
    skills: [] as string[],
    budgetMin: '',
    budgetMax: '',
    status: '',
    company: '',
  });
  const [currentSkill, setCurrentSkill] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [appliedProjects, setAppliedProjects] = useState<Set<string>>(new Set());
  
  const user = getCurrentUser();

  useEffect(() => {
    if (open) {
      const allProjects = getAllProjects();
      setProjects(allProjects);
      setFilteredProjects(allProjects.filter(p => p.status === 'Open'));
    }
  }, [open]);

  useEffect(() => {
    const searchFilters = {
      ...filters,
      budgetMin: filters.budgetMin ? parseInt(filters.budgetMin) : undefined,
      budgetMax: filters.budgetMax ? parseInt(filters.budgetMax) : undefined,
    };
    
    const results = searchProjects(searchFilters);
    setFilteredProjects(results.filter(p => p.status === 'Open'));
  }, [filters]);

  const addSkillFilter = () => {
    if (currentSkill.trim() && !filters.skills.includes(currentSkill.trim())) {
      setFilters(prev => ({
        ...prev,
        skills: [...prev.skills, currentSkill.trim()]
      }));
      setCurrentSkill('');
    }
  };

  const removeSkillFilter = (skill: string) => {
    setFilters(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill)
    }));
  };

  const clearFilters = () => {
    setFilters({
      skills: [],
      budgetMin: '',
      budgetMax: '',
      status: '',
      company: '',
    });
  };

  const handleApply = (project: Project) => {
    if (!user || !isDeveloper(user)) return;
    
    // Create application
    const applicationData = {
      project,
      developer: {
        id: user.id,
        name: user.name,
        avatarUrl: user.avatar || 'https://picsum.photos/seed/dev/40/40',
        title: user.title,
        skills: user.skills,
        experience: user.experience,
        portfolio: user.portfolio,
        bio: user.bio,
        availability: user.availability,
      },
      status: 'Applied' as const,
      proposal: `I'm interested in working on ${project.title}. My skills in ${user.skills.slice(0, 3).join(', ')} make me a great fit for this project.`,
    };
    
    createApplication(applicationData);
    setAppliedProjects(prev => new Set([...prev, project.id]));
  };

  const hasActiveFilters = filters.skills.length > 0 || filters.budgetMin || filters.budgetMax || filters.status || filters.company;

  const calculateMatchScore = (project: Project) => {
    if (!user || !isDeveloper(user)) return 0;
    
    const userSkills = user.skills.map(s => s.toLowerCase());
    const projectSkills = project.skills.map(s => s.toLowerCase());
    const matchingSkills = projectSkills.filter(skill => 
      userSkills.some(userSkill => userSkill.includes(skill) || skill.includes(userSkill))
    );
    
    return Math.round((matchingSkills.length / projectSkills.length) * 100);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Browse Projects</DialogTitle>
          <DialogDescription>
            Find and apply to projects that match your skills and interests.
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex gap-4 flex-1 overflow-hidden">
          {/* Filters Sidebar */}
          <div className={`${showFilters ? 'w-80' : 'w-0'} transition-all duration-300 overflow-hidden border-r`}>
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Filters</h3>
                {hasActiveFilters && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    Clear All
                  </Button>
                )}
              </div>
              
              <div>
                <Label>Skills</Label>
                <div className="flex gap-2 mt-1">
                  <Input
                    value={currentSkill}
                    onChange={(e) => setCurrentSkill(e.target.value)}
                    placeholder="Add skill"
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkillFilter())}
                  />
                  <Button type="button" onClick={addSkillFilter} size="sm">
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {filters.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="flex items-center gap-1">
                      {skill}
                      <X className="h-3 w-3 cursor-pointer" onClick={() => removeSkillFilter(skill)} />
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <Label>Budget Range ($)</Label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={filters.budgetMin}
                    onChange={(e) => setFilters(prev => ({ ...prev, budgetMin: e.target.value }))}
                  />
                  <Input
                    type="number"
                    placeholder="Max"
                    value={filters.budgetMax}
                    onChange={(e) => setFilters(prev => ({ ...prev, budgetMax: e.target.value }))}
                  />
                </div>
              </div>
              
              <div>
                <Label>Company</Label>
                <Input
                  value={filters.company}
                  onChange={(e) => setFilters(prev => ({ ...prev, company: e.target.value }))}
                  placeholder="Search companies"
                />
              </div>
            </div>
          </div>
          
          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2"
                >
                  <Filter className="h-4 w-4" />
                  Filters
                  {hasActiveFilters && (
                    <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 flex items-center justify-center text-xs">
                      {filters.skills.length + (filters.budgetMin || filters.budgetMax ? 1 : 0) + (filters.company ? 1 : 0)}
                    </Badge>
                  )}
                </Button>
                <span className="text-sm text-muted-foreground">
                  {filteredProjects.length} projects available
                </span>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredProjects.map((project) => {
                  const matchScore = calculateMatchScore(project);
                  const isApplied = appliedProjects.has(project.id);
                  
                  return (
                    <Card key={project.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="space-y-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg">{project.title}</h3>
                              <div className="flex items-center gap-2 mt-1">
                                <Building2 className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm text-muted-foreground">{project.company.name}</span>
                              </div>
                            </div>
                            {matchScore > 0 && (
                              <Badge className="bg-green-100 text-green-800">
                                {matchScore}% match
                              </Badge>
                            )}
                          </div>
                          
                          <p className="text-sm text-muted-foreground line-clamp-3">
                            {project.description}
                          </p>
                          
                          <div className="flex flex-wrap gap-1">
                            {project.skills.slice(0, 4).map((skill) => (
                              <Badge key={skill} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                            {project.skills.length > 4 && (
                              <Badge variant="outline" className="text-xs">
                                +{project.skills.length - 4} more
                              </Badge>
                            )}
                          </div>
                          
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <div className="flex items-center gap-4">
                              <span className="flex items-center gap-1">
                                <DollarSign className="h-3 w-3" />
                                ${project.compensation.winner.toLocaleString()}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {new Date(project.deadline).toLocaleDateString()}
                              </span>
                              <span className="flex items-center gap-1">
                                <Users className="h-3 w-3" />
                                {project.applicantsCount} applicants
                              </span>
                            </div>
                          </div>
                          
                          <div className="flex gap-2 pt-2">
                            <Button variant="outline" size="sm" className="flex items-center gap-1">
                              <Eye className="h-3 w-3" />
                              View Details
                            </Button>
                            <Button variant="outline" size="sm" className="flex items-center gap-1">
                              <Heart className="h-3 w-3" />
                              Save
                            </Button>
                            <Button 
                              size="sm" 
                              className="gradient-bg flex-1"
                              onClick={() => handleApply(project)}
                              disabled={isApplied}
                            >
                              {isApplied ? 'Applied' : 'Apply Now'}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
                
                {filteredProjects.length === 0 && (
                  <div className="col-span-2 text-center py-12">
                    <p className="text-muted-foreground">No projects found matching your criteria.</p>
                    <Button variant="outline" onClick={clearFilters} className="mt-4">
                      Clear Filters
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}