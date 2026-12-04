import { Outlet } from "@tanstack/react-router";
import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/Navbar";
import { SmoothScroll } from "@/components/SmoothScroll";

export function App() {
  return (
    <SmoothScroll>
      <div className="grain" aria-hidden="true" />
      <CustomCursor />
      <Navbar />
      <Outlet />
    </SmoothScroll>
  );
}
