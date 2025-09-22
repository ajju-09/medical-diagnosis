import type { ProvideRankedDiagnosesOutput } from '@/ai/flows/provide-ranked-diagnoses';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { AlertCircle, CheckCircle, ShieldAlert } from 'lucide-react';

type DiagnosisResultsProps = {
  diagnoses: ProvideRankedDiagnosesOutput;
};

const getLikelihoodProps = (likelihood: number) => {
  if (likelihood > 0.7) {
    return { variant: 'destructive', Icon: AlertCircle, label: 'High Risk' };
  }
  if (likelihood > 0.4) {
    return { variant: 'secondary', Icon: ShieldAlert, label: 'Medium Risk' };
  }
  return { variant: 'default', Icon: CheckCircle, label: 'Low Risk' };
};

export function DiagnosisResults({ diagnoses }: DiagnosisResultsProps) {
  const sortedDiagnoses = [...diagnoses].sort((a, b) => b.likelihood - a.likelihood);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Possible Diagnoses</CardTitle>
      </CardHeader>
      <CardContent>
        {diagnoses.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            <p>No potential diagnoses found based on the selected symptoms.</p>
            <p className="text-sm mt-2">Please try selecting a different combination of symptoms.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {sortedDiagnoses.map((diag, index) => {
              const { variant, Icon, label } = getLikelihoodProps(diag.likelihood);
              const percentage = Math.round(diag.likelihood * 100);

              return (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-card-foreground">{diag.diagnosis}</h3>
                    <Badge variant={variant as any}>
                      <Icon className="h-3 w-3 mr-1" />
                      {label}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4">
                    <Progress value={percentage} className="w-full h-2" />
                    <span className="font-mono text-sm font-semibold text-muted-foreground w-12 text-right">
                      {percentage}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
