import { redirect } from "next/navigation";
import { ReactNode } from "react";
import { getUser } from "~/lib/auth/tokenStorage";

const layout = async ({ children }: { children: ReactNode }) => {
  const user = await getUser();

  if (user) {
    redirect("/dashboard");
  }

  return <div className="font-mono w-full">{children}</div>;
};
export default layout;
