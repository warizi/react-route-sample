import UI from "@/shared/ui";
import Header from "./Header";
import { BACKGROUND_COLOR, HEADER_HEIGHT } from "../model/constants";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

function MainLayout() {
  
  return (
    <>
      <style>{`:root { --header-height: ${HEADER_HEIGHT}; }`}</style>
      <UI.Vertical className={`${BACKGROUND_COLOR}`}>
        <Header />
        <UI.Horizontal className={`h-[calc(100vh-var(--header-height))]`}>
          <Sidebar />
          <main className={`h-[calc(100vh-var(--header-height))] bg-slate-200 w-[calc(100vw-150px)] rounded-xl p-4 shadow-xl`}>
            <Outlet />
          </main>
        </UI.Horizontal>
      </UI.Vertical>
    </>
  );
};

export default MainLayout;