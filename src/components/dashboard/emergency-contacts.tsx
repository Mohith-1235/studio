import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { emergencyContacts } from '@/lib/data';
import { Separator } from '@/components/ui/separator';

export function EmergencyContacts() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Emergency Contacts</CardTitle>
                <CardDescription>Important local health service numbers.</CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="space-y-4">
                    {emergencyContacts.map((contact, index) => (
                        <li key={contact.name}>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <contact.Icon className="h-5 w-5 flex-shrink-0 text-destructive" />
                                    <span className="text-sm font-medium">{contact.name}</span>
                                </div>
                                <a href={`tel:${contact.number}`} className="text-sm font-semibold text-primary hover:underline">
                                    {contact.number}
                                </a>
                            </div>
                            {index < emergencyContacts.length - 1 && <Separator className="mt-4" />}
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
}
