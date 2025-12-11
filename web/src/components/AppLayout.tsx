import { Outlet } from "react-router";
import { Header } from "./Header";

export function AppLayout() {
  return (
    <div className="h-screen w-screen bg-gray-400 flex flex-col text-gray-100">
      <Header />
      <main className="p-3 w-full">
        <Outlet />
      </main>
    </div>
  );
}
