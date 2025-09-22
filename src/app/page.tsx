import { Logo } from '@/components/logo';
import { SymptomCheckerForm } from '@/components/symptom-checker-form';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-body text-foreground">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex items-center">
            <Logo className="h-8 w-8 mr-2 text-primary" />
            <h1 className="text-xl font-bold font-headline text-primary">BayesMD</h1>
          </div>
        </div>
      </header>
      
      <main className="flex-1">
        <SymptomCheckerForm />
      </main>

      <footer className="py-6 md:px-8 md:py-0 bg-background/95 mt-auto">
        <div className="container flex flex-col items-center justify-center gap-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            <span className="font-bold">Disclaimer:</span> BayesMD is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
          </p>
        </div>
      </footer>
    </div>
  );
}
