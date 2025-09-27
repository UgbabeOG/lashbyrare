import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { services, technicians } from "@/lib/data"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function BookAppointmentPage() {
    const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];

  return (
    <div className="space-y-8">
       <div>
        <h1 className="text-3xl font-bold font-headline">Book Your Appointment</h1>
        <p className="text-muted-foreground">Select a service and time that works for you.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>1. Select Service & Technician</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="service">Service</Label>
                        <Select>
                            <SelectTrigger id="service">
                                <SelectValue placeholder="Choose a service" />
                            </SelectTrigger>
                            <SelectContent>
                                {services.map(service => (
                                    <SelectItem key={service.id} value={service.id}>
                                        {service.name} (${service.price})
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                     <div>
                        <Label htmlFor="technician">Technician</Label>
                        <Select>
                            <SelectTrigger id="technician">
                                <SelectValue placeholder="Any Available" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="any">Any Available</SelectItem>
                                {technicians.map(tech => (
                                    <SelectItem key={tech.id} value={tech.id}>
                                        {tech.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>2. Select Date & Time</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-2">
                    <Calendar
                        mode="single"
                        selected={new Date()}
                        className="rounded-md border"
                    />
                    <div className="space-y-2">
                        <h3 className="font-medium">Available Times</h3>
                        <RadioGroup defaultValue={timeSlots[2]} className="grid grid-cols-2 gap-2">
                            {timeSlots.map(time => (
                                <div key={time}>
                                     <RadioGroupItem value={time} id={time} className="peer sr-only" />
                                     <Label
                                        htmlFor={time}
                                        className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                                     >
                                        {time}
                                     </Label>
                                </div>
                            ))}
                        </RadioGroup>
                    </div>
                </CardContent>
            </Card>
        </div>

        <div className="md:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle>Booking Summary</CardTitle>
                    <CardDescription>Please review your selections before confirming.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Service:</span>
                        <span>Hybrid Full Set</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Technician:</span>
                        <span>Alex</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Date:</span>
                        <span>{new Date().toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Time:</span>
                        <span>11:00 AM</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg">
                        <span>Total:</span>
                        <span>$150</span>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button className="w-full">Confirm Booking</Button>
                </CardFooter>
            </Card>
        </div>
      </div>
    </div>
  )
}
