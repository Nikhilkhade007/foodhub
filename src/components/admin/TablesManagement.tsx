"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MoreHorizontal, Trash2, QrCode } from "lucide-react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { QrCodeDialog } from "./QrCodeDialog";
import type { Table as TableType } from "@/lib/types";
import { getAllTables, deleteTable } from "@/lib/data";

export function TablesManagement() {
  const [tables, setTables] = useState<TableType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isQrDialogOpen, setIsQrDialogOpen] = useState(false);
  const [selectedTableId, setSelectedTableId] = useState<number | null>(null);

  useEffect(() => {
    setTables(getAllTables());
    setIsLoading(false);
  }, []);

  const refreshTables = () => {
    setTables(getAllTables());
  };

  const handleGenerateQr = (tableId: number) => {
    setSelectedTableId(tableId);
    setIsQrDialogOpen(true);
  };

  const handleDelete = (tableId: string) => {
    deleteTable(tableId);
    refreshTables();
    toast.error("Table Deleted", {
      description: `Table ${tableId} has been successfully removed.`,
    });
  };

  if (isLoading) {
    return <div>Loading tables...</div>;
  }

  return (
    <>
      <Card>
        <CardHeader className="lg:flex flex-row items-center justify-between space-y-0 pb-2">
          <div className="space-y-1">
            <CardTitle>Restaurant Tables</CardTitle>
            <CardDescription>
              View and manage the tables available for customer ordering.
            </CardDescription>
          </div>
          <div className="flex flex-row gap-2">
            <Button variant={"secondary"}>Total Tables: {tables.length}</Button>
            <Button variant={"outline"}>Add New Table</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Table Number</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tables
                  ?.sort((a, b) => a.tableNumber - b.tableNumber)
                  .map((table) => (
                    <TableRow key={table.id}>
                      <TableCell className="font-medium">
                        Table {table.tableNumber}
                      </TableCell>
                      <TableCell className="text-right gap-2 flex flex-col items-end justify-center lg:justify-end lg:flex-row">
                        <div className="inline-block mr-2">
                          <Button
                            variant={"outline"}
                            onClick={() => handleGenerateQr(table.tableNumber)}
                          >
                            <QrCode className="mr-2 h-4 w-4" /> Show QR
                          </Button>
                        </div>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant={"destructive"}>
                              <Trash2 className="mr-2 h-4 w-4" /> Delete
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone. This will
                                permanently delete table {table.tableNumber}.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDelete(table.id)}
                                className="bg-destructive hover:bg-destructive/90"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
      <QrCodeDialog
        isOpen={isQrDialogOpen}
        setIsOpen={setIsQrDialogOpen}
        tableId={selectedTableId}
      />
    </>
  );
}
