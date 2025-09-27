import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Gift, Copy } from "lucide-react";

export default function ProfilePage() {
    const qrCodeImage = PlaceHolderImages.find(p => p.id === 'qr-code');

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">My Profile & Rewards</h1>
                <p className="text-muted-foreground">View your loyalty status and share your referral code.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle>Loyalty Points</CardTitle>
                        <CardDescription>Scan your QR code in-store to earn and redeem points.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center text-center">
                        {qrCodeImage &&
                            <Image
                                src={qrCodeImage.imageUrl}
                                alt={qrCodeImage.description}
                                width={200}
                                height={200}
                                data-ai-hint={qrCodeImage.imageHint}
                                className="rounded-lg"
                            />
                        }
                        <p className="text-6xl font-bold mt-4">1,250</p>
                        <p className="text-muted-foreground">Points</p>
                        <p className="text-sm mt-4">Next reward: <strong>$10 off</strong> at 1,500 points.</p>
                    </CardContent>
                </Card>

                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Gift className="text-primary-foreground" />
                            Referral Program
                        </CardTitle>
                        <CardDescription>
                            Share your code with friends. When they book their first appointment, you both get a $20 credit!
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col sm:flex-row items-center gap-4 p-4 border-2 border-dashed rounded-lg">
                            <div className="flex-1 text-center sm:text-left">
                                <p className="text-sm text-muted-foreground">Your unique referral code</p>
                                <p className="text-2xl font-mono font-bold tracking-widest">RARE2024</p>
                            </div>
                            <Button>
                                <Copy className="mr-2 h-4 w-4" />
                                Copy Code
                            </Button>
                        </div>
                        <h4 className="font-semibold mt-6 mb-2">Your Referrals (2)</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="flex justify-between items-center p-2 rounded-md bg-secondary">
                                <span>Emily Smith</span>
                                <span className="font-medium text-green-600">Credit Received</span>
                            </li>
                             <li className="flex justify-between items-center p-2 rounded-md bg-secondary">
                                <span>Olivia Wilson</span>
                                <span className="font-medium text-green-600">Credit Received</span>
                            </li>
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
