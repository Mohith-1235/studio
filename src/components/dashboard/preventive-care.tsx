'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { getPreventiveInfo } from '@/app/actions';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Label } from '@/components/ui/label';
import { BookOpen } from 'lucide-react';
import { useEffect, useRef } from 'react';

const initialState = {
    data: null,
    error: null,
};

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending ? 'Loading...' : 'Get Info'}
        </Button>
    );
}

export function PreventiveCare() {
    const [state, formAction] = useFormState(getPreventiveInfo, initialState);
    const formRef = useRef<HTMLFormElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if(state.data || state.error) {
            contentRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [state]);

    return (
        <Card className="flex h-full flex-col">
            <CardHeader>
                <CardTitle>Preventive Healthcare Education</CardTitle>
                <CardDescription>Learn about hygiene, diet, and check-ups to stay healthy.</CardDescription>
            </CardHeader>
            <form ref={formRef} action={formAction} className="flex flex-1 flex-col justify-between">
                <CardContent>
                    <div className="space-y-2">
                        <Label htmlFor="language">Select Language</Label>
                        <Select name="language" defaultValue="english" required>
                            <SelectTrigger id="language">
                                <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="english">English</SelectItem>
                                <SelectItem value="hindi">Hindi</SelectItem>
                                <SelectItem value="bengali">Bengali</SelectItem>
                                <SelectItem value="telugu">Telugu</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                    <SubmitButton />
                </CardFooter>
            </form>
            {(state.data || state.error) && (
                <CardContent ref={contentRef} className="mt-4 border-t pt-6">
                    <ScrollArea className="h-40 rounded-md border p-4">
                        {state.data ? (
                            <div className='space-y-4'>
                                <h3 className="flex items-center gap-2 font-semibold text-primary">
                                    <BookOpen size={20} />
                                    Information
                                </h3>
                                <p className="text-sm whitespace-pre-wrap">{state.data.information}</p>
                            </div>
                        ) : state.error ? (
                            <p className="text-sm text-destructive">{state.error}</p>
                        ) : null}
                    </ScrollArea>
                </CardContent>
            )}
        </Card>
    );
}
