import ApplicationForm from '@/components/application-form';
import Footer from '@/components/footer';
import Header from '@/components/header';

export default function ApplyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto max-w-3xl px-4 py-12 md:py-20">
          <div className="text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
              Application for Access
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              This is the first filter. Most will not pass. Be clear, concise,
              and prove your commitment to execution. Low-effort applications are
              silently rejected.
            </p>
          </div>

          <div className="mt-12">
            <ApplicationForm />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
