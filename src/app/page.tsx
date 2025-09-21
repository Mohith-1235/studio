import { Header } from '@/components/layout/header';
import { SymptomChecker } from '@/components/dashboard/symptom-checker';
import { PreventiveCare } from '@/components/dashboard/preventive-care';
import { HealthTip } from '@/components/dashboard/health-tip';
import { VaccinationSchedule } from '@/components/dashboard/vaccination-schedule';
import { EmergencyContacts } from '@/components/dashboard/emergency-contacts';
import { IntegrationCard } from '@/components/dashboard/integration-card';
import { receiveHealthTips } from '@/ai/flows/receive-health-tips';

export default async function Home() {
  let initialTip = "Stay hydrated by drinking plenty of water throughout the day.";
  try {
    const initialTipResult = await receiveHealthTips({});
    if (initialTipResult?.tip) {
      initialTip = initialTipResult.tip;
    }
  } catch (error) {
    console.error("Failed to fetch initial health tip:", error);
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 p-4 md:p-8">
        <div className="container mx-auto">
            <section className="mb-8">
                <h2 className="font-headline text-3xl font-bold tracking-tight">Welcome to SwasthyaMitra</h2>
                <p className="text-muted-foreground">Your personal AI health assistant for a healthier life.</p>
            </section>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <SymptomChecker />
                </div>
                
                <HealthTip initialTip={initialTip} />
                
                <div className="lg:col-span-2">
                    <PreventiveCare />
                </div>
                
                <VaccinationSchedule />
                
                <EmergencyContacts />
                
                <IntegrationCard />
            </div>
        </div>
      </main>
    </div>
  );
}
