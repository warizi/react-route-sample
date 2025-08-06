import UI from "@/shared/ui";
import ActiveLink from "./ActiveLink";
import { useCurrentPath } from "../model/useActiveUrl";
import { NAV_ITEMS } from "../model/navItem";
import { BACKGROUND_COLOR } from "../model/constants";

function Sidebar() {
  const { isActive } = useCurrentPath();

  return (
    <UI.Vertical className={`w-[150px] h-[calc(100vh-var(--header-height))] py-4 ${BACKGROUND_COLOR} text-gray-100`}>
      {NAV_ITEMS.map((item) => (
        <ActiveLink
          key={item.to}
          to={item.to}
          title={item.title}
          isActive={isActive(item.to)}
        />
      ))}
    </UI.Vertical>
  );  
};

export default Sidebar;