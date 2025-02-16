import Header from "@/components/header";
import { AppSidebar } from "@/components/ui/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function CoreLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <SidebarProvider className="flex">
      <AppSidebar />
      <main className="p-2 flex-1 flex flex-col">
        <Header />
        {children}
      </main>
    </SidebarProvider>
  );
}
