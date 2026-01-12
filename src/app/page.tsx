import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Target, Users, Zap, Gauge } from 'lucide-react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const principles = [
  {
    icon: <Target className="h-8 w-8 text-primary" />,
    title: 'Access is Earned',
    description: 'Entry is through a rigorous application and verification process only.',
  },
  {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: 'Progress > Profiles',
    description: 'Your value is measured by your output, not your profile.',
  },
  {
    icon: <Gauge className="h-8 w-8 text-primary" />,
    title: 'Time Pressure Forces Truth',
    description: 'Strict deadlines on contracts and decisions reveal true commitment.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Inactivity = Removal',
    description: 'Failure to execute results in automatic removal from the platform.',
  },
];

const howItWorksSteps = [
    {
        icon: <CheckCircle className="h-10 w-10 text-accent" />,
        title: "1. Apply & Verify",
        description: "Submit a detailed application with a 30-day execution goal. Pass our AI evaluation and skill verification tasks to prove your worth.",
    },
    {
        icon: <Users className="h-10 w-10 text-accent" />,
        title: "2. Get Matched",
        description: "Receive a limited number of high-quality matches based on skill complementarity, commitment, and work style. No endless browsing.",
    },
    {
        icon: <Target className="h-10 w-10 text-accent" />,
        title: "3. Execute or Exit",
        description: "Enter a 30-day Execution Contract with your co-founder. Submit weekly check-ins and tangible output. Miss deadlines and you're out.",
    },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative w-full py-20 md:py-32 lg:py-40">
          {heroImage && (
             <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-primary/80" />
          <div className="container relative z-10 mx-auto px-4 text-center text-primary-foreground">
            <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Stop Talking. Start Building.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg md:text-xl">
              ForgeFlow is an execution-enforced founder matching platform. We
              filter for the committed, match them with precision, and enforce
              progress. No talkers, only builders.
            </p>
            <div className="mt-10">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/apply">Apply for Access</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="principles" className="bg-background py-16 sm:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                The ForgeFlow Doctrine
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                This is not a community. It's a high-pressure system designed to
                eliminate noise and reward execution.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {principles.map((principle) => (
                <div key={principle.title} className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    {principle.icon}
                  </div>
                  <h3 className="mt-6 font-headline text-lg font-semibold">{principle.title}</h3>
                  <p className="mt-2 text-muted-foreground">{principle.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="py-16 sm:py-24">
            <div className="container mx-auto px-4">
                <div className="text-center">
                    <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                        A Three-Step Elimination Engine
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                        Our process is designed to filter out the uncommitted at every stage.
                    </p>
                </div>
                <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-3">
                    {howItWorksSteps.map((step) => (
                        <Card key={step.title} className="bg-card/50">
                            <CardHeader className="items-center text-center">
                                {step.icon}
                                <CardTitle className="mt-4 font-headline text-xl">{step.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="text-center">
                                <p className="text-muted-foreground">{step.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>


        <section id="cta" className="bg-primary py-16 text-primary-foreground sm:py-24">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Are You a Builder?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg">
              If you have what it takes to survive our filters, your co-founder
              is waiting. The rest need not apply.
            </p>
            <div className="mt-8">
               <Button asChild size="lg" variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/apply">Prove Your Commitment</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
