'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { 
  Search, 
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
  MoreHorizontal,
  FileText,
  Award,
  Target,
  Briefcase,
  User,
  Settings,
  BookOpen,
  Trophy
} from 'lucide-react';
import { getCurrentUser, isDeveloper } from '@/lib/auth';
import { getDeveloperStats, getApplicationsByDeveloper, searchProjects } from '@/lib/database';
import { BrowseProjectsModal } from '@/components/modals/browse-projects-modal';

export const dynamic = 'force-dynamic';

export default function DeveloperDashboard() {
  const user = getCurrentUser();
  const [activeTab, setActiveTab] = useState('overview');
  const [showBrowseProjects, setShowBrowseProjects] = useState(false);
  const [stats, setStats] = useState({
    applications: 0,
    projectsWon: 0,
    earnings: 0,
    successRate: 0,
    avgRating: 4.8,
    completedProjects: 0
  });
  const [recentApplications, setRecentApplications] = useState<any[]>([]);
  const [recommendedProjects, setRecommendedProjects] = useState<any[]>([]);

  useEffect(() => {
    if (user && isDeveloper(user)) {
      // Load developer stats
      const developerStats = getDeveloperStats(user.id);
      setStats({
        applications: developerStats.totalApplications,
        projectsWon: developerStats.selected,
        earnings: developerStats.earnings,
        successRate: developerStats.successRate,
        avgRating: 4.8,
        completedProjects: developerStats.selected
      });

      // Load recent applications
      const applications = getApplicationsByDeveloper(user.id);
      setRecentApplications(applications.slice(0, 3).map(app => ({
        id: app.id,
        title: app.project.title,
        company: app.project.company.name,
        status: app.status,
        budget: app.project.compensation.winner,
        deadline: app.project.deadline,
        appliedDate: new Date().toISOString().split('T')[0],
        matchScore: Math.floor(Math.random() * 20) + 80
      })));

      // Load recommended projects based on user skills
      const allProjects = searchProjects({ skills: user.skills.slice(0, 2) });
      setRecommendedProjects(allProjects.slice(0, 3).map(project => ({
        id: project.id,
        title: project.title,
        company: project.company.name,
        budget: project.compensation.winner,
        deadline: project.deadline,
        skills: project.skills.slice(0, 3),
        matchScore: Math.floor(Math.random() * 20) + 80,
        applicants: project.applicantsCount
      })));
    }
  }, [user]);

  const skillProgress = [
    { skill: 'React', level: 95, projects: 12 },
    { skill: 'TypeScript', level: 88, projects: 10 },
    { skill: 'Next.js', level: 92, projects: 8 },
    { skill: 'Tailwind CSS', level: 85, projects: 15 },
    { skill: 'GraphQL', level: 78, projects: 5 }
  ];

  if (!user || !isDeveloper(user)) {
    return <div>Access denied</div>;
  }

  return (
    <div className="min-h-full bg-background">
      <div className="max-w-7xl mx-auto p-4 lg:p-6 space-y-6 lg:space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gradient mb-2">Developer Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user.name} - {user.title}</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="flex items-center gap-2" onClick={() => setShowBrowseProjects(true)}>
              <Search className="h-4 w-4" />
              Browse Projects
            </Button>
            <Button className="gradient-bg flex items-center gap-2">
              <User className="h-4 w-4" />
              Update Profile
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-blue-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Applications</p>
                  <p className="text-3xl font-bold text-blue-600">{stats.applications}</p>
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
                  <p className="text-sm font-medium text-muted-foreground">Projects Won</p>
                  <p className="text-3xl font-bold text-green-600">{stats.projectsWon}</p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <Trophy className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Earnings</p>
                  <p className="text-3xl font-bold text-purple-600">${stats.earnings.toLocaleString()}</p>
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
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recommended Projects */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Recommended Projects
                  </CardTitle>
                  <CardDescription>Projects matching your skills</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recommendedProjects.length > 0 ? recommendedProjects.map((project) => (
                    <div key={project.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold">{project.title}</h4>
                        <Badge className="bg-green-100 text-green-800">
                          {project.matchScore}% match
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{project.company}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                        <span className="flex items-center gap-1">
                          <DollarSign className="h-3 w-3" />
                          ${project.budget.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(project.deadline).toLocaleDateString()}
                        </span>
                        <span>{project.applicants} applicants</span>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {project.skills.map((skill: string) => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      <Button size="sm" className="w-full gradient-bg">
                        Apply Now
                      </Button>
                    </div>
                  )) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground mb-4">No recommended projects yet</p>
                      <Button onClick={() => setShowBrowseProjects(true)} className="gradient-bg">
                        Browse All Projects
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Recent Applications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentApplications.length > 0 ? recentApplications.map((application) => (
                    <div key={application.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-semibold">{application.title}</h4>
                        <p className="text-sm text-muted-foreground">{application.company}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3" />
                            ${application.budget.toLocaleString()}
                          </span>
                          <span>Applied: {application.appliedDate}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant={
                          application.status === 'Selected' ? 'default' : 
                          application.status === 'Shortlisted' ? 'secondary' : 
                          'outline'
                        }>
                          {application.status}
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">
                          {application.matchScore}% match
                        </p>
                      </div>
                    </div>
                  )) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground mb-4">No applications yet</p>
                      <Button onClick={() => setShowBrowseProjects(true)} className="gradient-bg">
                        Find Projects to Apply
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Performance Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5" />
                    Rating
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-yellow-600 mb-2">{stats.avgRating}</div>
                    <div className="flex justify-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < Math.floor(stats.avgRating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">Based on {stats.completedProjects} projects</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5" />
                    Availability
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <Badge className="mb-4 bg-green-100 text-green-800">
                      {user.availability}
                    </Badge>
                    <p className="text-sm text-muted-foreground">
                      ${user.hourlyRate}/hour
                    </p>
                    <Button size="sm" variant="outline" className="mt-2">
                      Update Status
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Growth
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">+24%</div>
                    <p className="text-sm text-muted-foreground mb-2">Earnings this month</p>
                    <p className="text-xs text-muted-foreground">vs last month</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Available Projects</CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                    <Button size="sm" className="gradient-bg" onClick={() => setShowBrowseProjects(true)}>
                      <Search className="h-4 w-4 mr-2" />
                      Browse All
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recommendedProjects.length > 0 ? recommendedProjects.map((project) => (
                    <div key={project.id} className="border rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-semibold">{project.title}</h3>
                          <p className="text-muted-foreground">{project.company}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              Due: {new Date(project.deadline).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="h-3 w-3" />
                              Budget: ${project.budget.toLocaleString()}
                            </span>
                            <span>{project.applicants} applicants</span>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">
                          {project.matchScore}% match
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.skills.map((skill: string) => (
                          <Badge key={skill} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">
                          Perfect match for your skills
                        </span>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </Button>
                          <Button size="sm" className="gradient-bg">
                            Apply Now
                          </Button>
                        </div>
                      </div>
                    </div>
                  )) : (
                    <div className="text-center py-12">
                      <p className="text-muted-foreground mb-4">No projects available</p>
                      <Button onClick={() => setShowBrowseProjects(true)} className="gradient-bg">
                        Browse All Projects
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Applications Tab */}
          <TabsContent value="applications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>My Applications</CardTitle>
                <CardDescription>Track your project applications and their status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentApplications.length > 0 ? recentApplications.map((application) => (
                    <div key={application.id} className="border rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-semibold">{application.title}</h3>
                          <p className="text-muted-foreground">{application.company}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <span>Applied: {application.appliedDate}</span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="h-3 w-3" />
                              ${application.budget.toLocaleString()}
                            </span>
                            <span>{application.matchScore}% match</span>
                          </div>
                        </div>
                        <Badge variant={
                          application.status === 'Selected' ? 'default' : 
                          application.status === 'Shortlisted' ? 'secondary' : 
                          'outline'
                        }>
                          {application.status}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">
                          Deadline: {application.deadline}
                        </span>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Messages
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View Project
                          </Button>
                        </div>
                      </div>
                    </div>
                  )) : (
                    <div className="text-center py-12">
                      <p className="text-muted-foreground mb-4">No applications yet</p>
                      <Button onClick={() => setShowBrowseProjects(true)} className="gradient-bg">
                        Find Projects to Apply
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Skills Tab */}
          <TabsContent value="skills" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Skill Progress
                </CardTitle>
                <CardDescription>Track your skill development and project experience</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {user.skills.map((skill, index) => {
                    const progress = skillProgress.find(s => s.skill === skill) || { level: 75, projects: 5 };
                    return (
                      <div key={skill} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{skill}</span>
                          <span className="text-sm text-muted-foreground">
                            {progress.projects} projects • {progress.level}%
                          </span>
                        </div>
                        <Progress value={progress.level} className="h-2" />
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Skill Recommendations</CardTitle>
                <CardDescription>Skills that could boost your project matches</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {['Docker', 'AWS', 'MongoDB', 'Vue.js', 'Python', 'Figma'].map((skill) => (
                    <div key={skill} className="border rounded-lg p-4 text-center">
                      <h4 className="font-medium mb-2">{skill}</h4>
                      <p className="text-xs text-muted-foreground mb-3">High demand</p>
                      <Button size="sm" variant="outline" className="w-full">
                        Learn More
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Profile Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-6">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback className="text-lg">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold">{user.name}</h3>
                    <p className="text-muted-foreground">{user.title}</p>
                    <p className="text-sm text-muted-foreground mt-2">{user.bio}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {user.skills.map((skill) => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-4 mt-4">
                      <Button variant="outline">
                        <Settings className="h-4 w-4 mr-2" />
                        Edit Profile
                      </Button>
                      <Button variant="outline">
                        View Public Profile
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Portfolio Links</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {Object.entries(user.portfolio).map(([platform, url]) => (
                    <div key={platform} className="flex justify-between items-center">
                      <span className="capitalize">{platform}</span>
                      <Button variant="outline" size="sm" asChild>
                        <a href={url} target="_blank" rel="noopener noreferrer">
                          View
                        </a>
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Availability</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Status</span>
                      <Badge className="bg-green-100 text-green-800">
                        {user.availability}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Hourly Rate</span>
                      <span className="font-semibold">${user.hourlyRate}/hr</span>
                    </div>
                    <Button className="w-full" variant="outline">
                      Update Availability
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Modals */}
      <BrowseProjectsModal open={showBrowseProjects} onOpenChange={setShowBrowseProjects} />
    </div>
  );
}