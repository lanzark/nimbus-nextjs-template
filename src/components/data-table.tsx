import type { ReactNode } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export type Column<Row> = {
  header: string;
  cell: (row: Row) => ReactNode;
  /** Aligned to the right, with digits of one width. */
  numeric?: boolean;
};

/**
 * A list of records: a table where it fits and, in less than 512px (a phone, a narrow column), one
 * card per record with the first column as its title. This file is the app's: change it freely.
 *
 * It is one table in both, so a button or a field in a cell exists once. The roles keep it a table
 * for screen readers, which some browsers forget once its rows stop looking like one.
 */
export function DataTable<Row>({
  label,
  columns,
  rows,
  rowKey,
  empty,
}: {
  /** What the list is, for screen readers. */
  label: string;
  columns: Column<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
  /** Shown when there are no records. */
  empty: ReactNode;
}) {
  if (rows.length === 0)
    return (
      <div className="px-4 py-10 text-center text-muted-foreground">
        {empty}
      </div>
    );
  return (
    <div className="@container">
      <Table role="table" aria-label={label} className="@max-lg:block">
        <TableHeader role="rowgroup" className="@max-lg:sr-only">
          <TableRow role="row">
            {columns.map((column) => (
              <TableHead
                key={column.header}
                role="columnheader"
                className={column.numeric ? "text-right" : undefined}
              >
                {column.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody role="rowgroup" className="@max-lg:block">
          {rows.map((row) => (
            <TableRow
              key={rowKey(row)}
              role="row"
              className="@max-lg:block @max-lg:py-2"
            >
              {columns.map((column, i) => (
                <TableCell
                  key={column.header}
                  role="cell"
                  className={`@max-lg:flex @max-lg:items-center @max-lg:justify-between @max-lg:gap-4 @max-lg:py-1.5 @max-lg:whitespace-normal ${
                    i === 0 ? "font-medium" : ""
                  } ${column.numeric ? "text-right tabular-nums" : ""}`}
                >
                  {i > 0 && (
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-muted-foreground @lg:hidden"
                    >
                      {column.header}
                    </span>
                  )}
                  <div className="min-w-0 wrap-anywhere @max-lg:not-first:text-right">
                    {column.cell(row)}
                  </div>
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
