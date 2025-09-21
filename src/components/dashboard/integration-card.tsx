import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/icons';

export function IntegrationCard() {
    return (
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 flex flex-col">
            <CardHeader>
                <CardTitle>Connect on the Go</CardTitle>
                <CardDescription>Access SwasthyaMitra easily via WhatsApp.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
                <WhatsAppIcon className="h-16 w-16 text-green-600" />
                <p className="text-sm text-muted-foreground">
                    Get health tips, check symptoms, and receive alerts directly on your phone.
                </p>
            </CardContent>
            <CardFooter>
                 <Button className="w-full bg-green-600 hover:bg-green-700 text-white gap-2">
                    <WhatsAppIcon className="h-5 w-5" />
                    Connect on WhatsApp
                </Button>
            </CardFooter>
        </Card>
    );
}
