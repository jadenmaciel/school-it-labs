import React from "react";

export default function NotFoundPage(): JSX.Element {
  return (
    <main className="min-h-[50vh] flex items-center justify-center p-8 text-center">
      <div>
        <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
        <p className="text-muted-foreground">The page you are looking for does not exist.</p>
      </div>
    </main>
  );
}


