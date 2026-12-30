import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// An example of a list and a form, built with the components in src/components/ui. Replace the whole
// page with the app's first screen.
const EXAMPLE = [
  { client: "Cliente A", status: "Pagado", tone: "tone-success", total: 4820 },
  {
    client: "Cliente B",
    status: "Pendiente",
    tone: "tone-warning",
    total: 1250,
  },
  { client: "Cliente C", status: "Vencido", tone: "tone-danger", total: 730 },
];
const money = new Intl.NumberFormat("es-PE", {
  style: "currency",
  currency: "PEN",
});

export default function Home() {
  return (
    <AppShell appName="Nueva app">
      <PageHeader
        eyebrow="Ejemplo"
        title="Tu app está lista para construir"
        description="Cuéntale a tu asistente de IA qué necesitas. Esta pantalla es solo una muestra, con datos inventados."
        actions={
          <>
            <Button variant="outline">Exportar</Button>
            <Button>Nuevo pedido</Button>
          </>
        }
      />
      <div className="grid items-start gap-6 md:grid-cols-[1fr_320px]">
        <Card className="py-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cliente</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {EXAMPLE.map((order) => (
                <TableRow key={order.client}>
                  <TableCell className="font-medium">{order.client}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={order.tone}>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {money.format(order.total)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Nuevo cliente</CardTitle>
          </CardHeader>
          <CardContent>
            <Field>
              <FieldLabel htmlFor="name">Nombre</FieldLabel>
              <Input id="name" name="name" />
              <FieldDescription>Como figura en su RUC.</FieldDescription>
            </Field>
          </CardContent>
          <CardFooter>
            <Button>Guardar</Button>
          </CardFooter>
        </Card>
      </div>
    </AppShell>
  );
}
