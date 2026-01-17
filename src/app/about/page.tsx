import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, 
  Users, 
  Target, 
  Heart, 
  Zap, 
  Shield, 
  Globe,
  ArrowLeft,
  Linkedin,
  Twitter,
  Github,
  Award,
  TrendingUp,
  CheckCircle
} from 'lucide-react';

export default function AboutPage() {
  const team = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Co-Founder',
      bio: 'Former VP of Engineering at TechCorp with 15+ years in building scalable platforms.',
      image: 'https://picsum.photos/seed/sarah/300/300',
      social: {
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      name: 'Michael Chen',
      role: 'CTO & Co-Founder',
      bio: 'AI/ML expert and former Google engineer passionate about connecting talent with opportunities.',
      image: 'https://picsum.photos/seed/michael/300/300',
      social: {
        linkedin: '#',
        github: '#'
      }
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head of Design',
      bio: 'Award-winning designer focused on creating intuitive and beautiful user experiences.',
      image: 'https://picsum.photos/seed/emily/300/300',
      social: {
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      name: 'David Kim',
      role: 'Head of Growth',
      bio: 'Growth strategist with expertise in building communities and scaling platforms globally.',
      image: 'https://picsum.photos/seed/david/300/300',
      social: {
        linkedin: '#',
        twitter: '#'
      }
    }
  ];

  const values = [
    {
      icon: Shield,
      title: 'Fair Compensation',
      description: 'We believe every contributor deserves fair payment for their time and expertise.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: CheckCircle,
      title: 'Transparency',
      description: 'Open processes, clear communication, and honest feedback at every step.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Users,
      title: 'Community First',
      description: 'Building a supportive community where everyone can thrive and grow together.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Leveraging cutting-edge technology to solve real problems in the freelance world.',
      color: 'from-orange-500 to-red-500'
    }
  ];

  const stats = [
    { label: 'Active Users', value: '50,000+', icon: Users },
    { label: 'Projects Completed', value: '15,000+', icon: Award },
    { label: 'Total Earnings Paid', value: '$25M+', icon: TrendingUp },
    { label: 'Countries Served', value: '120+', icon: Globe },
  ];

  const milestones = [
    {
      year: '2022',
      title: 'The Beginning',
      description: 'CollabForge was founded with a mission to create fair opportunities for developers and designers worldwide.'
    },
    {
      year: '2023',
      title: 'AI Integration',
      description: 'Launched our revolutionary AI-powered matching system, increasing project success rates by 300%.'
    },
    {
      year: '2024',
      title: 'Global Expansion',
      description: 'Expanded to 120+ countries and reached 50,000+ active users, becoming a truly global platform.'
    },
    {
      year: '2025',
      title: 'The Future',
      description: 'Continuing to innovate with new features, partnerships, and opportunities for our community.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary via-accent to-primary animate-gradient relative">
        {/* Back Button */}
        <div className="absolute top-6 left-6 z-10">
          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-2 text-white/80 hover:text-white hover:bg-white/10"
            asChild
          >
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>

        <div className="container mx-auto px-4 py-20 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold font-headline mb-6">
            About CollabForge
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto mb-8">
            We're on a mission to revolutionize how companies and talent collaborate, 
            creating fair opportunities and transparent processes for everyone.
          </p>
          
          <div className="flex items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Heart className="h-4 w-4" />
              <span>Built with passion</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              <span>Global community</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              <span>Mission-driven</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Mission Section */}
        <section className="mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-8">
              Our <span className="text-gradient">Mission</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              At CollabForge, we believe that talent should be rewarded fairly and opportunities should be accessible to everyone. 
              We're building a platform where companies can find exceptional developers and designers, while ensuring that 
              every contributor receives fair compensation for their time and expertise.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="border-0 bg-gradient-to-br from-card to-card/50 text-left">
                <CardContent className="p-8">
                  <Target className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-4">Our Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To become the world's most trusted platform for project-based collaboration, 
                    where innovation meets opportunity and everyone wins.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-0 bg-gradient-to-br from-card to-card/50 text-left">
                <CardContent className="p-8">
                  <Heart className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-4">Our Values</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Fairness, transparency, and community are at the heart of everything we do. 
                    We're committed to creating positive outcomes for all our users.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Our <span className="text-gradient">Impact</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Numbers that reflect our commitment to building a thriving global community
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="border-0 bg-gradient-to-br from-card to-card/50 text-center hover:scale-105 transition-transform">
                <CardContent className="p-6">
                  <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit mb-4">
                    <stat.icon className="h-8 w-8" />
                  </div>
                  <div className="text-3xl font-bold text-gradient mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              What We <span className="text-gradient">Stand For</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our core values guide every decision we make and every feature we build
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-0 bg-gradient-to-br from-card to-card/50 hover:scale-105 transition-all duration-300">
                <CardContent className="p-8">
                  <div className={`bg-gradient-to-r ${value.color} p-4 rounded-full w-fit mb-6`}>
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Timeline Section */}
        <section className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Our <span className="text-gradient">Journey</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From a simple idea to a global platform - here's how we've grown
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-start gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center text-white font-bold">
                      {milestone.year}
                    </div>
                  </div>
                  <Card className="flex-1 border-0 bg-gradient-to-br from-card to-card/50">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{milestone.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Meet Our <span className="text-gradient">Team</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The passionate people behind CollabForge, working to make collaboration fair and accessible
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="border-0 bg-gradient-to-br from-card to-card/50 text-center hover:scale-105 transition-transform">
                <CardContent className="p-6">
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="rounded-full object-cover"
                    />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                  <p className="text-primary text-sm mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{member.bio}</p>
                  
                  <div className="flex justify-center gap-3">
                    {member.social.linkedin && (
                      <Button variant="ghost" size="sm" className="p-2">
                        <Linkedin className="h-4 w-4" />
                      </Button>
                    )}
                    {member.social.twitter && (
                      <Button variant="ghost" size="sm" className="p-2">
                        <Twitter className="h-4 w-4" />
                      </Button>
                    )}
                    {member.social.github && (
                      <Button variant="ghost" size="sm" className="p-2">
                        <Github className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <Card className="border-0 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 p-12">
            <CardContent className="p-0">
              <h3 className="text-3xl md:text-4xl font-bold font-headline mb-6">
                Join Our Mission
              </h3>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Be part of a community that's changing how the world collaborates. 
                Whether you're a company or a developer, there's a place for you here.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="gradient-bg font-semibold">
                  <Link href="/register">
                    Get Started Today <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/how-it-works">Learn How It Works</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}