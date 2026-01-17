'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { 
  Plus, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Eye,
  MessageSquare,
  Star,
  Calendar,
  Filter,
  Search,
  MoreHorizontal,
  FileText,
  Award,
  Target
} from 'lucide-react';
import { getCurrentUser, isCompany } from '@/lib/auth';
import { getCompanyStats, getProjectsByCompany, getAllDevelopers } from '@/lib/database';
import { CreateProjectModal } from '@/components/modals/create-project-modal';
import { FindDevelopersModal } from '@/components/modals/find-developers-modal';

export const dynamic = 'force-dynamic';

export default function CompanyDashboard() {
  const user = getCurrentUser();
  const [activeTab, setActiveTab] = useState('overview');
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [showFindDevelopers, setShowFindDevelopers] = useState(false);
  const [stats, setStats] = useState({
    activeProjects: 0,
    totalApplications: 0,
    budgetSpent: 0,
    successRate: 0,
    avgProjectTime: 28,
    totalDevelopers: 0
  });
  const [recentProjects, setRecentProjects] = useState<any[]>([]);
  const [topDevelopers, setTopDevelopers] = useState<any[]>([]);

  useEffect(() => {
    if (user && isCompany(user)) {
      // Load company stats
      const companyStats = getCompanyStats(user.id);
      setStats({
        activeProjects: companyStats.activeProjects,
        totalApplications: companyStats.totalApplications,
        budgetSpent: companyStats.totalBudget,
        successRate: companyStats.successRate,
        avgProjectTime: 28,
        totalDevelopers: getAllDevelopers().length
      });

      // Load recent projects
      const projects = getProjectsByCompany(user.id);
      setRecentProjects(projects.slice(0, 3).map((project: any) => ({
        id: project.id,
        title: project.title,
        status: project.status,
        applications: project.applicantsCount,
        budget: project.compensation.winner,
        deadline: project.deadline,
        progress: project.status === 'Completed' ? 100 : project.status === 'Open' ? 30 : 65
      })));

      // Load top developers
      const developers = getAllDevelopers().slice(0, 3).map((dev: any) => ({
        id: dev.id,
        name: dev.name,
        avatar: dev.avatar || 'https://picsum.photos/seed/dev/40/40',
        rating: 4.8,
        completedProjects: Math.floor(Math.random() * 30) + 10,
        skills: dev.skills.slice(0, 3),
        hourlyRate: dev.hourlyRate || 75
      }));
      setTopDevelopers(developers);
    }
  }, [user]);

  if (!user || !isCompany(user)) {
    return <div>Access denied</div>;
  }

  return (
    <div className="min-h-full bg-background">
      <div className="max-w-7xl mx-auto p-4 lg:p-6 space-y-6 lg:space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gradient mb-2">Company Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user.name} from {user.companyName}</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="flex items-center gap-2" onClick={() => setShowFindDevelopers(true)}>
              <Search className="h-4 w-4" />
              Find Developers
            </Button>
            <Button className="gradient-bg flex items-center gap-2" onClick={() => setShowCreateProject(true)}>
              <Plus className="h-4 w-4" />
              Post New Project
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-blue-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Projects</p>
                  <p className="text-3xl font-bold text-blue-600">{stats.activeProjects}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <FileText className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Applications</p>
                  <p className="text-3xl font-bold text-green-600">{stats.totalApplications}</p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Budget Spent</p>
                  <p className="text-3xl font-bold text-purple-600">${stats.budgetSpent.toLocaleString()}</p>
                </div>
                <div className="bg-purple-100 p-3 rounded-full">
                  <DollarSign className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Success Rate</p>
                  <p className="text-3xl font-bold text-orange-600">{stats.successRate}%</p>
                </div>
                <div className="bg-orange-100 p-3 rounded-full">
                  <TrendingUp className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="developers">Developers</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Projects */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Recent Projects
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentProjects.length > 0 ? recentProjects.map((project: any) => (
                    <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-semibold">{project.title}</h4>
                        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {project.applications} applications
                          </span>
                          <span className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3" />
                            ${project.budget.toLocaleString()}
                          </span>
                        </div>
                        <Progress value={project.progress} className="mt-2" />
                      </div>
                      <Badge variant={project.status === 'Completed' ? 'default' : project.status === 'Open' ? 'secondary' : 'outline'}>
                        {project.status}
                      </Badge>
                    </div>
                  )) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground mb-4">No projects yet</p>
                      <Button onClick={() => setShowCreateProject(true)} className="gradient-bg">
                        Create Your First Project
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Top Developers */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    Top Developers
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {topDevelopers.map((developer: any) => (
                    <div key={developer.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={developer.avatar} />
                          <AvatarFallback>{developer.name.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold">{developer.name}</h4>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span>{developer.rating}</span>
                            <span>•</span>
                            <span>{developer.completedProjects} projects</span>
                          </div>
                          <div className="flex gap-1 mt-1">
                            {developer.skills.slice(0, 2).map((skill: string) => (
                              <Badge key={skill} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">${developer.hourlyRate}/hr</p>
                        <Button size="sm" variant="outline" className="mt-2">
                          View Profile
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Manage your projects and team efficiently</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button className="h-20 flex-col gap-2" variant="outline" onClick={() => setShowCreateProject(true)}>
                    <Plus className="h-6 w-6" />
                    Post New Project
                  </Button>
                  <Button className="h-20 flex-col gap-2" variant="outline" onClick={() => setShowFindDevelopers(true)}>
                    <Search className="h-6 w-6" />
                    Browse Developers
                  </Button>
                  <Button className="h-20 flex-col gap-2" variant="outline">
                    <MessageSquare className="h-6 w-6" />
                    Messages
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>All Projects</CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                    <Button size="sm" className="gradient-bg" onClick={() => setShowCreateProject(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      New Project
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentProjects.length > 0 ? recentProjects.map((project: any) => (
                    <div key={project.id} className="border rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-semibold">{project.title}</h3>
                          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              Due: {project.deadline}
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="h-3 w-3" />
                              Budget: ${project.budget.toLocaleString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="h-3 w-3" />
                              {project.applications} applications
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={project.status === 'Completed' ? 'default' : project.status === 'Open' ? 'secondary' : 'outline'}>
                            {project.status}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <Progress value={project.progress} className="mb-4" />
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">{project.progress}% Complete</span>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </Button>
                          <Button variant="outline" size="sm">
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Messages
                          </Button>
                        </div>
                      </div>
                    </div>
                  )) : (
                    <div className="text-center py-12">
                      <p className="text-muted-foreground mb-4">No projects created yet</p>
                      <Button onClick={() => setShowCreateProject(true)} className="gradient-bg">
                        Create Your First Project
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Developers Tab */}
          <TabsContent value="developers" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Available Developers</CardTitle>
                  <Button size="sm" className="gradient-bg" onClick={() => setShowFindDevelopers(true)}>
                    <Search className="h-4 w-4 mr-2" />
                    Browse All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {topDevelopers.map((developer: any) => (
                    <div key={developer.id} className="border rounded-lg p-6">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={developer.avatar} />
                          <AvatarFallback>{developer.name.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h3 className="font-semibold">{developer.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm">{developer.rating}</span>
                            <span className="text-sm text-muted-foreground">•</span>
                            <span className="text-sm text-muted-foreground">{developer.completedProjects} projects</span>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {developer.skills.map((skill: string) => (
                              <Badge key={skill} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex justify-between items-center mt-4">
                            <span className="font-semibold">${developer.hourlyRate}/hr</span>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                View Profile
                              </Button>
                              <Button size="sm" className="gradient-bg">
                                Invite
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Project Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Average Project Duration</span>
                      <span className="font-semibold">{stats.avgProjectTime} days</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Success Rate</span>
                      <span className="font-semibold">{stats.successRate}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Total Developers Worked With</span>
                      <span className="font-semibold">{stats.totalDevelopers}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Budget Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Total Spent</span>
                      <span className="font-semibold">${stats.budgetSpent.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Average Project Cost</span>
                      <span className="font-semibold">${stats.activeProjects > 0 ? Math.round(stats.budgetSpent / stats.activeProjects).toLocaleString() : '0'}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>ROI</span>
                      <span className="font-semibold text-green-600">+245%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Modals */}
      <CreateProjectModal open={showCreateProject} onOpenChange={setShowCreateProject} />
      <FindDevelopersModal open={showFindDevelopers} onOpenChange={setShowFindDevelopers} />
    </div>
  );
}