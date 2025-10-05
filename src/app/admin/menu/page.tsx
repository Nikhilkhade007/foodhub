import { MenuTable } from "@/components/admin/MenuTable";

export default function AdminMenuPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold">Menu Management</h1>
      </div>
      <MenuTable />
    </div>
  );
}
