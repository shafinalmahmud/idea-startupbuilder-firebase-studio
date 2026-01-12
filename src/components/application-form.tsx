'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { handleSubmitApplication } from '@/app/apply/actions';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  fullName: z.string().min(2, {
    message: 'Full name must be at least 2 characters.',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  applicationText: z
    .string()
    .min(100, {
      message: 'Application must be at least 100 characters.',
    })
    .max(5000, {
      message: 'Application must not exceed 5000 characters.',
    }),
  executionGoal: z
    .string()
    .min(20, {
      message: 'Execution goal must be at least 20 characters.',
    })
    .max(500, {
      message: 'Execution goal must not exceed 500 characters.',
    }),
});

export default function ApplicationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      email: '',
      applicationText: '',
      executionGoal: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      await handleSubmitApplication(values);
    } catch (error) {
      console.error('Submission error:', error);
      toast({
        variant: 'destructive',
        title: 'Evaluation Failed',
        description: 'There was an error processing your application. Please try again.',
      });
      setIsSubmitting(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Your Details</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input placeholder="you@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="applicationText"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Story & Skills</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe your background, skills, and why you are committed to building. Be specific about what you can do."
                      className="min-h-[200px]"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    This is your chance to prove you are a builder. Detail your
                    technical or business skills and your commitment (≥10 hrs/week).
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="executionGoal"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>30-Day Execution Goal</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'Launch a functional MVP for a SaaS waitlist system with user authentication and Stripe integration.'"
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Define a concrete, tangible deliverable you will ship
                    within 30 days. This will be part of your execution contract.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Evaluating Application...
                </>
              ) : (
                'Submit for AI Evaluation'
              )}
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              By submitting, you agree to a one-time, non-refundable
              application fee.
            </p>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
