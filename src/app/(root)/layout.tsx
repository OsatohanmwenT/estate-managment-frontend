import React from "react";
import { AppSidebar } from "~/components/shared/AppSider";
import { SidebarProvider, SidebarTrigger } from "~/components/ui/sidebar";

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <SidebarProvider>
        <AppSidebar />
        <div className="font-sans w-full">
          <div className="px-4 py-3 w-full border-b sticky top-0 bg-background z-10">
            <SidebarTrigger className="rounded-xs h-auto w-auto p-2 hover:bg-neutral-100" />
          </div>
          {children}
        </div>
      </SidebarProvider>
    </>
  );
};

export default RootLayout;
