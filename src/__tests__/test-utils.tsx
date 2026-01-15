/* eslint-disable react-refresh/only-export-components */

import type { ReactNode } from "react";
import { render } from "@testing-library/react";
import { UserProvider } from "../contexts/UserContext";
import { CssBaseline } from "@mui/material";

const AllProviders = ({ children }: { children: ReactNode }) => {
  return (
    <UserProvider>
      <CssBaseline />
      {children}
    </UserProvider>
  );
};

const customRender = (ui: React.ReactElement) => render(ui, { wrapper: AllProviders });

export * from "@testing-library/react";
export { customRender as render };
