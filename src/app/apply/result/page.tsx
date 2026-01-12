'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  AlertCircle,
  CheckCircle2,
  ThumbsDown,
  Loader2,
  Sparkles,
  Target,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import type { AiApplicationEvaluationOutput } from '@/ai/flows/ai-application-evaluation';
import Header from '@/components/header';
import Footer from '@/components/footer';

function ResultContent() {
  const searchParams = useSearchParams();
  const resultStr = searchParams.get('result');

  if (!resultStr) {
    return (
      <div className="flex flex-col items-center justify-center text-center">
        <Loader2 className="h-12 w-12 animate-spin text-muted-foreground" />
        <h1 className="mt-4 font-headline text-2xl font-bold">
          Loading Evaluation...
        </h1>
        <p className="text-muted-foreground">Please wait a moment.</p>
      </div>
    );
  }

  let result: AiApplicationEvaluationOutput;
  try {
    result = JSON.parse(resultStr);
  } catch (error) {
    return (
      <div className="flex flex-col items-center justify-center text-center">
        <AlertCircle className="h-12 w-12 text-destructive" />
        <h1 className="mt-4 font-headline text-2xl font-bold">
          Invalid Result Data
        </h1>
        <p className="text-muted-foreground">
          There was an error parsing the evaluation result.
        </p>
      </div>
    );
  }

  const getRecommendationContent = () => {
    switch (result.recommendation) {
      case 'approve':
        return {
          icon: <CheckCircle2 className="h-16 w-16 text-green-500" />,
          title: 'Application Approved',
          description:
            'Congratulations. You have passed the initial filter. Your commitment to execution is clear. Welcome to the Forge.',
          badge: <Badge variant="default" className="bg-green-600">Approved</Badge>,
          nextStep: (
            <Button asChild className="mt-6">
              <Link href="/dashboard">Proceed to Onboarding</Link>
            </Button>
          ),
        };
      case 'review':
        return {
          icon: <AlertCircle className="h-16 w-16 text-yellow-500" />,
          title: 'Application Under Review',
          description:
            'Our AI has flagged your application for manual review. This indicates potential but requires human verification. We will contact you via email within 48 hours.',
          badge: <Badge variant="secondary" className="bg-yellow-500 text-black">Review</Badge>,
        };
      case 'reject':
        return {
          icon: <ThumbsDown className="h-16 w-16 text-destructive" />,
          title: 'Application Rejected',
          description:
            'Your application did not meet the required threshold for quality, feasibility, or alignment with our execution-first principles. You may re-apply in 90 days.',
          badge: <Badge variant="destructive">Rejected</Badge>,
        };
      default:
        return {
          icon: <AlertCircle className="h-16 w-16 text-muted-foreground" />,
          title: 'Unknown Status',
          description: 'An unknown recommendation status was received.',
          badge: <Badge variant="outline">Unknown</Badge>,
        };
    }
  };

  const content = getRecommendationContent();
  const qualityScore = Math.round(result.qualityScore * 100);
  const alignmentScore = Math.round(result.alignmentScore * 100);

  return (
    <>
      <Card className="w-full">
        <CardHeader className="items-center text-center">
          {content.icon}
          <div className='pt-4'>{content.badge}</div>
          <CardTitle className="pt-2 font-headline text-3xl">
            {content.title}
          </CardTitle>
          <CardDescription className="max-w-xl">
            {content.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          {content.nextStep}
        </CardContent>
      </Card>
      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Evaluation Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="mb-2 flex justify-between">
                <p className="font-semibold">Application Quality Score</p>
                <p className="font-mono text-primary">{qualityScore}/100</p>
              </div>
              <Progress value={qualityScore} />
            </div>
            <div>
              <div className="mb-2 flex justify-between">
                <p className="font-semibold">Platform Alignment Score</p>
                <p className="font-mono text-primary">{alignmentScore}/100</p>
              </div>
              <Progress value={alignmentScore} />
            </div>
            <div>
              <p className="font-semibold">Reasoning</p>
              <p className="mt-1 text-sm text-muted-foreground">{result.reason}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Target className="h-5 w-5 text-primary" />
              Execution Goal Assessment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {result.feasibilityAssessment}
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

export default function ResultPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto max-w-4xl px-4 py-12 md:py-20">
          <Suspense fallback={<p>Loading result...</p>}>
            <ResultContent />
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  );
}
