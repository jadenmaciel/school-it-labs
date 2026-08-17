import { PropsWithChildren } from "react";

export default function PageContainer({ children }: PropsWithChildren) {
  return (
    <div className="w-full mx-auto min-h-screen flex flex-col">{children}</div>
  );
}


