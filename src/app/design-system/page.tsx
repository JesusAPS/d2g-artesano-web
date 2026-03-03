import { Button } from "@/shared/ui/button"
import { Input } from "@/shared/ui/input"
import { Label } from "@/shared/ui/label"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/shared/ui/card"

export default function DesignSystemPage() {
    return (
        <div className="container mx-auto py-10 space-y-10">
            <h1 className="text-3xl font-bold">Design System / Sistema de Diseño</h1>

            <section className="space-y-4">
                <h2 className="text-xl font-semibold">Buttons / Botones</h2>
                <div className="flex flex-wrap gap-4">
                    <Button>Default</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="destructive">Destructive</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                </div>
                <div className="flex flex-wrap gap-4 items-center">
                    <Button size="sm">Small</Button>
                    <Button size="default">Default</Button>
                    <Button size="lg">Large</Button>
                    <Button size="icon">🔔</Button>
                </div>
            </section>

            <section className="space-y-4 w-full max-w-md">
                <h2 className="text-xl font-semibold">Inputs & Labels</h2>
                <div className="grid w-full max-w-sm items-center gap-1.5">
                    <Label htmlFor="email">Email / Correo</Label>
                    <Input type="email" id="email" placeholder="Email" />
                </div>
                <div className="grid w-full max-w-sm items-center gap-1.5">
                    <Label htmlFor="disabled">Disabled / Deshabilitado</Label>
                    <Input disabled type="email" id="disabled" placeholder="Disabled" />
                </div>
            </section>

            <section className="space-y-4 max-w-lg">
                <h2 className="text-xl font-semibold">Card / Tarjeta</h2>
                <Card>
                    <CardHeader>
                        <CardTitle>Card Title / Título</CardTitle>
                        <CardDescription>Card Description / Descripción de la tarjeta.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p>Card Content. This is where the main content goes. / Contenido principal.</p>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full">Action / Acción</Button>
                    </CardFooter>
                </Card>
            </section>
        </div>
    )
}
