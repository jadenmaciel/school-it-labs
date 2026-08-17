import { BrowserRouter } from "react-router-dom";
import { AppProviders } from "./providers";
import { AppRoutes } from "./router";
import { Analytics } from "@vercel/analytics/react";

const App = () => {
  return (
    <AppProviders>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
      <Analytics />
    </AppProviders>
  );
};

export default App;


