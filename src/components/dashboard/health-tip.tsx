'use client';

import { useState, useTransition } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lightbulb, RefreshCw } from 'lucide-react';
import { getHealthTip } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

export function HealthTip({ initialTip }: { initialTip: string }) {
    const [tip, setTip] = useState(initialTip);
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    const handleNewTip = () => {
        startTransition(async () => {
            const result = await getHealthTip();
            if (result.data) {
                setTip(result.data);
            } else if (result.error) {
                toast({
                    variant: 'destructive',
                    title: 'Error',
                    description: result.error,
                });
            }
        });
    };

    return (
        <Card className="flex h-full flex-col">
            <CardHeader>
                <CardTitle>Daily Health Tip</CardTitle>
                <CardDescription>A small tip to improve your well-being.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
                <div className="flex items-start gap-4">
                    <Lightbulb className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                    <p className="text-sm">{tip}</p>
                </div>
            </CardContent>
            <CardFooter className="flex justify-end">
                <Button variant="ghost" size="sm" onClick={handleNewTip} disabled={isPending}>
                    <RefreshCw className={`mr-2 h-4 w-4 ${isPending ? 'animate-spin' : ''}`} />
                    New Tip
                </Button>
            </CardFooter>
        </Card>
    );
}
