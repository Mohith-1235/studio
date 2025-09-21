'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { getSymptomAnalysis } from '@/app/actions';
import { AlertCircle, Bot } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const initialState = {
  data: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? 'Analyzing...' : 'Check Symptoms'}
    </Button>
  );
}

export function SymptomChecker() {
  const [state, formAction] = useFormState(getSymptomAnalysis, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error?.server) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error.server,
      });
    }
  }, [state.error, toast]);

  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <CardTitle>AI Symptom Checker</CardTitle>
        <CardDescription>Describe your symptoms to get potential insights. This is not a medical diagnosis.</CardDescription>
      </CardHeader>
      <div className="flex flex-1 flex-col justify-between">
        <form action={formAction}>
          <CardContent>
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="symptoms">Your Symptoms</Label>
                <Textarea id="symptoms" name="symptoms" placeholder="e.g., I have a high fever, a sore throat, and a headache..." className="min-h-32" required />
                {state.error?.symptoms && <p className="text-sm text-destructive">{state.error.symptoms[0]}</p>}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <SubmitButton />
          </CardFooter>
        </form>
        {state.data && (
          <CardContent className="mt-4 border-t pt-6">
              <div className="space-y-4">
                  <h3 className="flex items-center gap-2 font-semibold text-primary">
                      <Bot size={20} />
                      AI Analysis
                  </h3>
                  <Alert>
                      <AlertCircle className="h-4 w-4" />
                      <AlertTitle>Potential Conditions</AlertTitle>
                      <AlertDescription>
                          {state.data.potentialDiseases}
                      </AlertDescription>
                  </Alert>
                  <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertTitle>Advice</AlertTitle>
                      <AlertDescription>
                          {state.data.advice}
                      </AlertDescription>
                  </Alert>
              </div>
          </CardContent>
        )}
      </div>
    </Card>
  );
}
