'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { X, Plus } from 'lucide-react';
import { createProject } from '@/lib/database';
import { getCurrentUser, isCompany } from '@/lib/auth';
import { useRouter } from 'next/navigation';

interface CreateProjectModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateProjectModal({ open, onOpenChange }: CreateProjectModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    longDescription: '',
    skills: [] as string[],
    deliverables: [] as string[],
    timeline: '',
    deadline: '',
    winnerCompensation: '',
    participationCompensation: '',
  });
  
  const [currentSkill, setCurrentSkill] = useState('');
  const [currentDeliverable, setCurrentDeliverable] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const user = getCurrentUser();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isCompany(user)) return;
    
    setIsSubmitting(true);
    
    try {
      const projectData = {
        title: formData.title,
        description: formData.description,
        longDescription: formData.longDescription,
        skills: formData.skills,
        deliverables: formData.deliverables,
        timeline: formData.timeline,
        deadline: formData.deadline,
        compensation: {
          winner: parseInt(formData.winnerCompensation),
          participation: parseInt(formData.participationCompensation),
        },
        company: {
          id: user.id,
          name: user.companyName,
          logoUrl: 'https://picsum.photos/seed/company/40/40',
          domain: user.website?.replace('https://', '') || 'company.com',
          description: user.description,
        },
        status: 'Open' as const,
        imageUrl: 'https://picsum.photos/seed/project/600/400',
        imageHint: 'project illustration',
      };
      
      const newProject = createProject(projectData);
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        longDescription: '',
        skills: [],
        deliverables: [],
        timeline: '',
        deadline: '',
        winnerCompensation: '',
        participationCompensation: '',
      });
      
      onOpenChange(false);
      
      // Refresh the page or redirect
      router.refresh();
      
    } catch (error) {
      console.error('Error creating project:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const addSkill = () => {
    if (currentSkill.trim() && !formData.skills.includes(currentSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, currentSkill.trim()]
      }));
      setCurrentSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill)
    }));
  };

  const addDeliverable = () => {
    if (currentDeliverable.trim() && !formData.deliverables.includes(currentDeliverable.trim())) {
      setFormData(prev => ({
        ...prev,
        deliverables: [...prev.deliverables, currentDeliverable.trim()]
      }));
      setCurrentDeliverable('');
    }
  };

  const removeDeliverable = (deliverable: string) => {
    setFormData(prev => ({
      ...prev,
      deliverables: prev.deliverables.filter(d => d !== deliverable)
    }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Project</DialogTitle>
          <DialogDescription>
            Post a new project to find talented developers and designers.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            <div>
              <Label htmlFor="title">Project Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="e.g., E-commerce Dashboard Redesign"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="description">Short Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Brief description of your project (1-2 sentences)"
                rows={2}
                required
              />
            </div>
            
            <div>
              <Label htmlFor="longDescription">Detailed Description *</Label>
              <Textarea
                id="longDescription"
                value={formData.longDescription}
                onChange={(e) => setFormData(prev => ({ ...prev, longDescription: e.target.value }))}
                placeholder="Provide detailed requirements, expectations, and project scope"
                rows={4}
                required
              />
            </div>
            
            <div>
              <Label>Required Skills *</Label>
              <div className="flex gap-2 mb-2">
                <Input
                  value={currentSkill}
                  onChange={(e) => setCurrentSkill(e.target.value)}
                  placeholder="Add a skill (e.g., React, Node.js)"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                />
                <Button type="button" onClick={addSkill} size="sm">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="flex items-center gap-1">
                    {skill}
                    <X className="h-3 w-3 cursor-pointer" onClick={() => removeSkill(skill)} />
                  </Badge>
                ))}
              </div>
            </div>
            
            <div>
              <Label>Deliverables *</Label>
              <div className="flex gap-2 mb-2">
                <Input
                  value={currentDeliverable}
                  onChange={(e) => setCurrentDeliverable(e.target.value)}
                  placeholder="Add a deliverable (e.g., Source code, Documentation)"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addDeliverable())}
                />
                <Button type="button" onClick={addDeliverable} size="sm">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.deliverables.map((deliverable) => (
                  <Badge key={deliverable} variant="secondary" className="flex items-center gap-1">
                    {deliverable}
                    <X className="h-3 w-3 cursor-pointer" onClick={() => removeDeliverable(deliverable)} />
                  </Badge>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="timeline">Timeline *</Label>
                <Input
                  id="timeline"
                  value={formData.timeline}
                  onChange={(e) => setFormData(prev => ({ ...prev, timeline: e.target.value }))}
                  placeholder="e.g., 4 Weeks"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="deadline">Deadline *</Label>
                <Input
                  id="deadline"
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData(prev => ({ ...prev, deadline: e.target.value }))}
                  required
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="winnerCompensation">Winner Compensation ($) *</Label>
                <Input
                  id="winnerCompensation"
                  type="number"
                  value={formData.winnerCompensation}
                  onChange={(e) => setFormData(prev => ({ ...prev, winnerCompensation: e.target.value }))}
                  placeholder="5000"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="participationCompensation">Participation Compensation ($) *</Label>
                <Input
                  id="participationCompensation"
                  type="number"
                  value={formData.participationCompensation}
                  onChange={(e) => setFormData(prev => ({ ...prev, participationCompensation: e.target.value }))}
                  placeholder="500"
                  required
                />
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="gradient-bg">
              {isSubmitting ? 'Creating...' : 'Create Project'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}