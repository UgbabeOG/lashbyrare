"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { summarizeClientProfileNotes } from '@/ai/flows/client-profile-note-summarization';
import { Wand2, Sparkles } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from '@/components/ui/skeleton';

export function NoteSummarizer({ initialNotes }: { initialNotes: string }) {
  const [notes, setNotes] = useState(initialNotes);
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSummarize = async () => {
    setIsLoading(true);
    setSummary('');
    try {
      const result = await summarizeClientProfileNotes({ notes });
      setSummary(result.summary);
    } catch (error) {
      console.error('Error summarizing notes:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate summary.",
      })
    }
    setIsLoading(false);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6 mt-6">
      <Card>
        <CardHeader>
          <CardTitle>Technician Notes</CardTitle>
          <CardDescription>Add or edit notes for this client.</CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Enter client preferences, allergies, past service details, etc."
            rows={10}
            className="w-full"
          />
          <Button onClick={handleSummarize} disabled={isLoading || !notes} className="mt-4 w-full">
            {isLoading ? 'Generating...' : <><Wand2 className="mr-2 h-4 w-4" /> Generate Summary</>}
          </Button>
        </CardContent>
      </Card>
      <Card className="bg-secondary">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="text-primary-foreground" />
            AI Summary
          </CardTitle>
          <CardDescription>Key points from the notes for a quick overview before the appointment.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
            </div>
          )}
          {summary && <div className="text-sm text-foreground/90 whitespace-pre-wrap">{summary}</div>}
          {!isLoading && !summary && <p className="text-sm text-muted-foreground">Click "Generate Summary" to see important points from the notes.</p>}
        </CardContent>
      </Card>
    </div>
  );
}
