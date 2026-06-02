"use client";

import { useEffect, useMemo, useState } from "react";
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
import { api } from "@/lib/api";
import { useAppStore } from "@/store/use-app-store";
import type { TableUser } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function UsersTable() {
  const { user, accessToken } = useAppStore();
  const [filter, setFilter] = useState("");
  const [data, setData] = useState<TableUser[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user || user.role === "PATIENT") {
      setData([]);
      return;
    }
    api
      .users(accessToken)
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : "Could not load users"));
  }, [accessToken, user]);

  const columns = useMemo<ColumnDef<TableUser>[]>(
    () => [
      { accessorKey: "id", header: "ID" },
      {
        accessorKey: "profile.displayName",
        header: "Name",
        cell: ({ row }) => row.original.profile?.displayName ?? "Not set",
      },
      { accessorKey: "email", header: "Email" },
      { accessorKey: "role", header: "Role" },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <Badge>{row.original.status}</Badge>,
      },
      {
        accessorKey: "createdAt",
        header: "Created",
        cell: ({ row }) => (row.original.createdAt ? new Date(row.original.createdAt).toLocaleDateString() : "Unknown"),
      },
    ],
    [],
  );
  const table = useReactTable({
    data,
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
          <CardTitle>User table</CardTitle>
          <p className="mt-1 text-xs text-zinc-500">Loaded from `/api/users`; providers and admins only.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" disabled>
            <Download className="h-4 w-4" />
            CSV
          </Button>
          <Button variant="secondary" size="sm" disabled>
            <SlidersHorizontal className="h-4 w-4" />
            Columns
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Search users..." />
        {error && <p className="text-sm text-amber-700 dark:text-amber-200">{error}</p>}
        {(!user || user.role === "PATIENT") && <p className="text-sm text-zinc-500">Login as provider or admin to load users from the database.</p>}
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
              {table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td className="px-4 py-8 text-center text-zinc-500" colSpan={columns.length}>
                    No user rows returned from the API.
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="border-t border-zinc-100 dark:border-zinc-900">
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-3">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-xs text-zinc-500">Page {table.getPageCount() === 0 ? 0 : table.getState().pagination.pageIndex + 1} of {table.getPageCount()}</p>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>Previous</Button>
            <Button variant="secondary" size="sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>Next</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
