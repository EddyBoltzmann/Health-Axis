"use client";

import { useMemo, useState } from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Download, SlidersHorizontal } from "lucide-react";
import { users } from "@/lib/mock-data";
import type { TableUser } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function UsersTable() {
  const [filter, setFilter] = useState("");
  const columns = useMemo<ColumnDef<TableUser>[]>(
    () => [
      { accessorKey: "id", header: "ID" },
      { accessorKey: "name", header: "Name" },
      { accessorKey: "role", header: "Role" },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <Badge>{row.original.status}</Badge>,
      },
      {
        accessorKey: "risk",
        header: "Risk",
        cell: ({ row }) => <Badge className={row.original.risk === "High" ? "border-rose-200 text-rose-700 dark:border-rose-900 dark:text-rose-200" : ""}>{row.original.risk}</Badge>,
      },
      { accessorKey: "lastSeen", header: "Last seen" },
    ],
    [],
  );
  const table = useReactTable({
    data: users,
    columns,
    state: { globalFilter: filter },
    onGlobalFilterChange: setFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle>Responsive user table</CardTitle>
          <p className="mt-1 text-xs text-zinc-500">Sorting, filtering, pagination, export, and column controls.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">
            <Download className="h-4 w-4" />
            CSV
          </Button>
          <Button variant="secondary" size="sm">
            <SlidersHorizontal className="h-4 w-4" />
            Columns
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Search users..." />
        <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="sticky top-0 bg-zinc-50 text-xs uppercase text-zinc-500 dark:bg-zinc-900">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th key={header.id} className="px-4 py-3">
                      <button onClick={header.column.getToggleSortingHandler()} className="font-semibold">
                        {flexRender(header.column.columnDef.header, header.getContext())}
                      </button>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="border-t border-zinc-100 dark:border-zinc-900">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-3">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-xs text-zinc-500">Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}</p>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>Previous</Button>
            <Button variant="secondary" size="sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>Next</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
