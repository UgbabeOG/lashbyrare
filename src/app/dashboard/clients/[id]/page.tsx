import { notFound } from "next/navigation";
import Image from "next/image";
import { clients, appointments, services } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone } from "lucide-react";
import { NoteSummarizer } from "./note-summarizer";

type ClientProfilePageProps = {
  params: {
    id: string;
  };
};

export default function ClientProfilePage({ params }: ClientProfilePageProps) {
  const client = clients.find((c) => c.id === params.id);

  if (!client) {
    notFound();
  }

  const clientAppointments = appointments.filter((a) => a.clientId === client.id);
  const avatar = PlaceHolderImages.find((p) => p.id === client.avatarId);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row items-start gap-6">
        <Card className="w-full md:w-1/3 text-center md:text-left">
            <CardContent className="p-6 flex flex-col items-center md:items-start">
                <Avatar className="w-24 h-24 mb-4">
                    {avatar && <AvatarImage src={avatar.imageUrl} alt={client.name} data-ai-hint={avatar.imageHint} />}
                    <AvatarFallback>{client.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h1 className="text-2xl font-bold font-headline">{client.name}</h1>
                <p className="text-muted-foreground">Client since {new Date(client.joinDate).toLocaleDateString()}</p>
                <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2 justify-center md:justify-start">
                        <Mail className="h-4 w-4" />
                        <span>{client.email}</span>
                    </div>
                    <div className="flex items-center gap-2 justify-center md:justify-start">
                        <Phone className="h-4 w-4" />
                        <span>{client.phone}</span>
                    </div>
                </div>
            </CardContent>
        </Card>

        <Card className="w-full md:w-2/3">
          <CardHeader>
            <CardTitle>Service History</CardTitle>
            <CardDescription>A log of all past and upcoming appointments for {client.name}.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clientAppointments.map((appointment) => {
                  const service = services.find((s) => s.id === appointment.serviceId);
                  return (
                    <TableRow key={appointment.id}>
                      <TableCell className="font-medium">{service?.name || "N/A"}</TableCell>
                      <TableCell>{new Date(appointment.date).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge variant={appointment.status === 'completed' ? 'default' : appointment.status === 'cancelled' ? 'destructive' : 'secondary'}>
                          {appointment.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <NoteSummarizer initialNotes={client.notes} />
    </div>
  );
}
