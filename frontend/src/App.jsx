import { useState } from "react";
import { Routes, Route } from "react-router";
import { pageRoute } from "./route";

import { AuthProvider } from "~/contexts/AuthContext";
import ProtectRouter from "~/Components/Auth/ProtectRouter";
function App() {
  return (
    <AuthProvider>
      <Routes>
        {pageRoute.map((route, i) => {
          // console.log(route);
          const Page = route.component;

          return route.protected ? (
            <Route element={<ProtectRouter />} key={i}>
              <Route path={route.path} element={<Page />}></Route>
            </Route>
          ) : (
            <Route key={i} path={route.path} element={<Page />}></Route>
          );
        })}
      </Routes>
    </AuthProvider>
  );
}

export default App;
