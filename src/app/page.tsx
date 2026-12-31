import { AppShell } from "@/components/app-shell";
import { type Column, DataTable } from "@/components/data-table";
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

// An example of a list and a form, built with the components in src/components/ui. Replace the whole
// page with the app's first screen.
const EXAMPLE = [
  {
    id: "P-101",
    client: "Cliente A",
    due: "12 ene.",
    status: "Pagado",
    tone: "tone-success",
    total: 4820,
  },
  {
    id: "P-102",
    client: "Cliente B",
    due: "15 ene.",
    status: "Pendiente",
    tone: "tone-warning",
    total: 1250,
  },
  {
    id: "P-103",
    client: "Cliente C",
    due: "3 ene.",
    status: "Vencido",
    tone: "tone-danger",
    total: 730,
  },
];
const money = new Intl.NumberFormat("es-PE", {
  style: "currency",
  currency: "PEN",
});

const COLUMNS: Column<(typeof EXAMPLE)[number]>[] = [
  { header: "Cliente", cell: (order) => order.client },
  { header: "Pedido", cell: (order) => order.id },
  { header: "Vence", cell: (order) => order.due },
  {
    header: "Estado",
    cell: (order) => (
      <Badge variant="outline" className={order.tone}>
        {order.status}
      </Badge>
    ),
  },
  {
    header: "Total",
    numeric: true,
    cell: (order) => money.format(order.total),
  },
];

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
          <DataTable
            label="Pedidos"
            columns={COLUMNS}
            rows={EXAMPLE}
            rowKey={(order) => order.id}
            empty="Aún no hay pedidos."
          />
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
