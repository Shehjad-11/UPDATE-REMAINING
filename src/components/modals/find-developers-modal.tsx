'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Star, MessageSquare, Eye, Filter, X } from 'lucide-react';
import { searchDevelopers, getAllDevelopers } from '@/lib/database';
import { DeveloperProfile } from '@/lib/auth';

interface FindDevelopersModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function FindDevelopersModal({ open, onOpenChange }: FindDevelopersModalProps) {
  const [developers, setDevelopers] = useState<DeveloperProfile[]>([]);
  const [filteredDevelopers, setFilteredDevelopers] = useState<DeveloperProfile[]>([]);
  const [filters, setFilters] = useState({
    skills: [] as string[],
    experience: '',
    availability: '',
    hourlyRateMin: '',
    hourlyRateMax: '',
  });
  const [currentSkill, setCurrentSkill] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (open) {
      const allDevelopers = getAllDevelopers();
      setDevelopers(allDevelopers);
      setFilteredDevelopers(allDevelopers);
    }
  }, [open]);

  useEffect(() => {
    const searchFilters = {
      ...filters,
      hourlyRateMin: filters.hourlyRateMin ? parseInt(filters.hourlyRateMin) : undefined,
      hourlyRateMax: filters.hourlyRateMax ? parseInt(filters.hourlyRateMax) : undefined,
    };
    
    const results = searchDevelopers(searchFilters);
    setFilteredDevelopers(results);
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
      experience: '',
      availability: '',
      hourlyRateMin: '',
      hourlyRateMax: '',
    });
  };

  const hasActiveFilters = filters.skills.length > 0 || filters.experience || filters.availability || filters.hourlyRateMin || filters.hourlyRateMax;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Find Developers</DialogTitle>
          <DialogDescription>
            Search and filter developers based on skills, experience, and availability.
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
                <Label>Experience Level</Label>
                <Select value={filters.experience} onValueChange={(value) => setFilters(prev => ({ ...prev, experience: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Any experience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Any experience</SelectItem>
                    <SelectItem value="1-2">1-2 years</SelectItem>
                    <SelectItem value="3-5">3-5 years</SelectItem>
                    <SelectItem value="5+">5+ years</SelectItem>
                    <SelectItem value="8+">8+ years</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label>Availability</Label>
                <Select value={filters.availability} onValueChange={(value) => setFilters(prev => ({ ...prev, availability: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Any availability" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Any availability</SelectItem>
                    <SelectItem value="Full-time">Full-time</SelectItem>
                    <SelectItem value="Part-time">Part-time</SelectItem>
                    <SelectItem value="Unavailable">Unavailable</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label>Hourly Rate Range ($)</Label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={filters.hourlyRateMin}
                    onChange={(e) => setFilters(prev => ({ ...prev, hourlyRateMin: e.target.value }))}
                  />
                  <Input
                    type="number"
                    placeholder="Max"
                    value={filters.hourlyRateMax}
                    onChange={(e) => setFilters(prev => ({ ...prev, hourlyRateMax: e.target.value }))}
                  />
                </div>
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
                      {filters.skills.length + (filters.experience ? 1 : 0) + (filters.availability ? 1 : 0) + (filters.hourlyRateMin || filters.hourlyRateMax ? 1 : 0)}
                    </Badge>
                  )}
                </Button>
                <span className="text-sm text-muted-foreground">
                  {filteredDevelopers.length} developers found
                </span>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid grid-cols-1 gap-4">
                {filteredDevelopers.map((developer) => (
                  <Card key={developer.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={developer.avatar} />
                          <AvatarFallback>
                            {developer.name.split(' ').map((n: string) => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold">{developer.name}</h3>
                              <p className="text-sm text-muted-foreground">{developer.title}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <div className="flex items-center gap-1">
                                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                  <span className="text-sm">4.8</span>
                                </div>
                                <span className="text-sm text-muted-foreground">•</span>
                                <span className="text-sm text-muted-foreground">{developer.experience}</span>
                                <span className="text-sm text-muted-foreground">•</span>
                                <Badge variant={developer.availability === 'Full-time' ? 'default' : 'secondary'} className="text-xs">
                                  {developer.availability}
                                </Badge>
                              </div>
                            </div>
                            
                            <div className="text-right">
                              <p className="font-semibold">${developer.hourlyRate}/hr</p>
                            </div>
                          </div>
                          
                          <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                            {developer.bio}
                          </p>
                          
                          <div className="flex flex-wrap gap-1 mt-3">
                            {developer.skills.slice(0, 4).map((skill: string) => (
                              <Badge key={skill} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                            {developer.skills.length > 4 && (
                              <Badge variant="outline" className="text-xs">
                                +{developer.skills.length - 4} more
                              </Badge>
                            )}
                          </div>
                          
                          <div className="flex gap-2 mt-4">
                            <Button size="sm" variant="outline" className="flex items-center gap-1">
                              <Eye className="h-3 w-3" />
                              View Profile
                            </Button>
                            <Button size="sm" variant="outline" className="flex items-center gap-1">
                              <MessageSquare className="h-3 w-3" />
                              Message
                            </Button>
                            <Button size="sm" className="gradient-bg">
                              Invite to Project
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                
                {filteredDevelopers.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">No developers found matching your criteria.</p>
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