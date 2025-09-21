import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { vaccinationSchedule } from '@/lib/data';

export function VaccinationSchedule() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Vaccination Schedule</CardTitle>
        <CardDescription>Recommended immunization schedule for children.</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {vaccinationSchedule.map((item) => (
            <AccordionItem value={item.age} key={item.age}>
              <AccordionTrigger>{item.age}</AccordionTrigger>
              <AccordionContent>
                <div className="flex flex-col gap-2 pl-2 text-sm">
                    <p><strong>Vaccine:</strong> {item.vaccine}</p>
                    <p className="text-muted-foreground"><strong>Protects Against:</strong> {item.protectsAgainst}</p>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
