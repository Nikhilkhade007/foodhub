import { TablesManagement } from "@/components/admin/TablesManagement";

export default function AdminTablesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold">Table Management</h1>
      </div>
      <TablesManagement />
    </div>
  );
}
