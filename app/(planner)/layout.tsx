import type { ReactNode } from "react";
import Container from "../components/Container";

export default function PlannerLayout({ children }: { children: ReactNode }) {
  return (
    <div className="py-10">
      <Container>{children}</Container>
    </div>
  );
}