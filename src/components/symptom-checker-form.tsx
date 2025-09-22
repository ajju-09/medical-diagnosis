'use client';

import * as React from 'react';
import { useActionState, useTransition } from 'react';
import { useFormStatus } from 'react-dom';
import { Stethoscope, BotMessageSquare, Sparkles } from 'lucide-react';

import { getDiagnosisAction, type FormState } from '@/app/actions';
import { commonSymptoms } from '@/lib/symptoms';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { DiagnosisResults } from './diagnosis-results';
import { Skeleton } from './ui/skeleton';

const initialState: FormState = {
  message: '',
  diagnoses: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending} size="lg">
      {pending ? (
        <>
          <Sparkles className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Stethoscope className="mr-2 h-4 w-4" />
          Get Diagnosis
        </>
      )}
    </Button>
  );
}

function ResultsPanel({ state, pending }: { state: FormState; pending: boolean }) {
  if (pending) {
    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle>Possible Diagnoses</CardTitle>
          <CardDescription>Generating report based on your symptoms...</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-5 w-1/3" />
              <div className="flex items-center gap-4">
                <Skeleton className="h-2 w-full" />
                <Skeleton className="h-5 w-12" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  if (state.diagnoses) {
    return <DiagnosisResults diagnoses={state.diagnoses} />;
  }

  return (
    <Card className="h-full flex flex-col items-center justify-center text-center">
      <CardHeader>
        <div className="mx-auto bg-secondary rounded-full p-4">
            <BotMessageSquare className="h-10 w-10 text-primary" />
        </div>
        <CardTitle className="mt-4">Your Diagnosis Report</CardTitle>
        <CardDescription>
          Your potential diagnoses will appear here once you select symptoms and run the analysis.
        </CardDescription>
      </CardHeader>
    </Card>
  );
}


export function SymptomCheckerForm() {
  const [state, formAction] = useActionState(getDiagnosisAction, initialState);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  
  React.useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Analysis Error',
        description: state.error,
      });
    }
  }, [state, toast]);

  const handleFormAction = (formData: FormData) => {
    startTransition(() => {
        formAction(formData);
    });
  };

  return (
    <form action={handleFormAction} className="container py-8">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <Card>
          <CardHeader>
            <CardTitle>Symptom Checker</CardTitle>
            <CardDescription>Select the symptoms you are currently experiencing.</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-96 pr-4">
              <div className="space-y-4">
                {commonSymptoms.map((symptom) => (
                  <div key={symptom.id} className="flex items-center space-x-3 p-2 rounded-md hover:bg-muted/50 transition-colors">
                    <Checkbox 
                      id={symptom.id} 
                      name="symptoms" 
                      value={symptom.name}
                    />
                    <symptom.Icon className="h-5 w-5 text-primary" />
                    <Label htmlFor={symptom.id} className="font-medium flex-1 cursor-pointer">
                      {symptom.name}
                    </Label>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </Card>

        <div className="sticky top-20">
            <ResultsPanel state={state} pending={isPending} />
        </div>
      </div>
    </form>
  );
}
