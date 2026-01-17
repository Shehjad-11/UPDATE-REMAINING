import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Check, 
  ArrowRight, 
  Star, 
  Zap, 
  Shield, 
  Users, 
  Crown,
  ArrowLeft,
  Sparkles
} from 'lucide-react';

export default function PricingPage() {
  const plans = [
    {
      name: 'Starter',
      price: 'Free',
      period: 'Forever',
      description: 'Perfect for individual developers getting started',
      features: [
        'Browse unlimited projects',
        'Apply to 5 projects per month',
        'Basic profile customization',
        'Community support',
        'Standard project notifications',
        'Basic skill matching'
      ],
      buttonText: 'Get Started Free',
      buttonVariant: 'outline' as const,
      popular: false,
      color: 'from-gray-500 to-slate-500'
    },
    {
      name: 'Professional',
      price: '$29',
      period: 'per month',
      description: 'For serious developers and small companies',
      features: [
        'Everything in Starter',
        'Unlimited project applications',
        'Priority project matching',
        'Advanced portfolio features',
        'Direct messaging with clients',
        'Priority support',
        'Analytics dashboard',
        'Custom proposal templates'
      ],
      buttonText: 'Start Professional',
      buttonVariant: 'default' as const,
      popular: true,
      color: 'from-blue-500 to-purple-500'
    },
    {
      name: 'Enterprise',
      price: '$99',
      period: 'per month',
      description: 'For large companies and agencies',
      features: [
        'Everything in Professional',
        'Post unlimited projects',
        'Team collaboration tools',
        'Advanced analytics',
        'Custom branding',
        'Dedicated account manager',
        'API access',
        'White-label solutions',
        'Custom integrations'
      ],
      buttonText: 'Contact Sales',
      buttonVariant: 'outline' as const,
      popular: false,
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const faqs = [
    {
      question: 'How does the compensation system work?',
      answer: 'All shortlisted participants receive guaranteed compensation for their time and effort. Winners receive the full project budget, while other participants get fair participation rewards.'
    },
    {
      question: 'Can I cancel my subscription anytime?',
      answer: 'Yes, you can cancel your subscription at any time. Your plan will remain active until the end of your current billing period.'
    },
    {
      question: 'Is there a free trial for paid plans?',
      answer: 'Yes, we offer a 14-day free trial for all paid plans. No credit card required to start your trial.'
    },
    {
      question: 'How do you ensure project quality?',
      answer: 'We have a rigorous vetting process for both companies and developers. All projects go through quality checks and we provide detailed feedback systems.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, and bank transfers for enterprise customers. All payments are processed securely.'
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
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-8">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Simple, Transparent Pricing</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold font-headline mb-6">
            Choose Your Perfect Plan
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto mb-8">
            Start free and scale as you grow. Fair pricing for everyone, from individual developers to enterprise teams.
          </p>
          
          <div className="flex items-center justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4" />
              <span>No hidden fees</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4" />
              <span>14-day free trial</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Pricing Cards */}
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <Card 
                key={index} 
                className={`relative border-0 bg-gradient-to-br from-card to-card/50 hover:scale-105 transition-all duration-300 ${
                  plan.popular ? 'ring-2 ring-primary shadow-2xl' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-primary to-accent text-white px-4 py-1">
                      <Crown className="w-3 h-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-4">
                  <div className={`mx-auto bg-gradient-to-r ${plan.color} p-4 rounded-full w-fit mb-4`}>
                    {plan.name === 'Starter' && <Users className="h-8 w-8 text-white" />}
                    {plan.name === 'Professional' && <Zap className="h-8 w-8 text-white" />}
                    {plan.name === 'Enterprise' && <Crown className="h-8 w-8 text-white" />}
                  </div>
                  
                  <CardTitle className="font-headline text-2xl">{plan.name}</CardTitle>
                  <CardDescription className="text-sm">{plan.description}</CardDescription>
                  
                  <div className="mt-6">
                    <div className="text-4xl font-bold">
                      {plan.price}
                      {plan.price !== 'Free' && <span className="text-lg font-normal text-muted-foreground">/{plan.period}</span>}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm">
                        <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className={`w-full ${plan.popular ? 'gradient-bg' : ''}`}
                    variant={plan.buttonVariant}
                    size="lg"
                  >
                    {plan.buttonText}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Features Comparison */}
        <section className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Why Choose <span className="text-gradient">CollabForge</span>?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience the benefits that make us the preferred platform for project collaboration
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 bg-gradient-to-br from-card to-card/50 text-center">
              <CardHeader>
                <div className="mx-auto bg-gradient-to-r from-green-500 to-emerald-500 p-4 rounded-full w-fit mb-4">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="font-headline">Guaranteed Payments</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  All shortlisted participants receive fair compensation. Your time and effort are always valued and rewarded.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-gradient-to-br from-card to-card/50 text-center">
              <CardHeader>
                <div className="mx-auto bg-gradient-to-r from-blue-500 to-purple-500 p-4 rounded-full w-fit mb-4">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="font-headline">AI-Powered Matching</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Advanced algorithms ensure perfect project-talent alignment, increasing success rates for everyone.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-gradient-to-br from-card to-card/50 text-center">
              <CardHeader>
                <div className="mx-auto bg-gradient-to-r from-orange-500 to-red-500 p-4 rounded-full w-fit mb-4">
                  <Star className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="font-headline">Quality Assurance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Rigorous vetting process and quality standards ensure professional, high-quality project outcomes.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Got questions? We've got answers. Here are the most common questions about our platform.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="border-0 bg-gradient-to-br from-card to-card/50">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-3">{faq.question}</h3>
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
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
                Ready to Transform Your Career?
              </h3>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join thousands of successful professionals who have found their perfect projects on CollabForge
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="gradient-bg font-semibold">
                  <Link href="/register">
                    Start Free Today <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/projects">Browse Projects</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}