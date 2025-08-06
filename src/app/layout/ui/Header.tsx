import UI from "@/shared/ui";
import { BACKGROUND_COLOR } from "../model/constants";
import { Link } from "react-router-dom";
import { ROUTES_URL } from "@/shared/constants";

function Header() {
  return (
    <UI.Horizontal justify="between" align="center" className={`w-full h-[--header-height] px-4 ${BACKGROUND_COLOR} text-white`}>
      <h1 className="text-2xl leading-[--header-height]">Spring Security Master</h1>
      <UI.Horizontal className="gap-4">
        <Link to={ROUTES_URL.LOGIN} className="hover:text-white h-[30px] text-gray-200">
          로그인
        </Link>
        <Link to={ROUTES_URL.SIGNUP} className="hover:text-white h-[30px] text-gray-200">
          회원가입
        </Link>
      </UI.Horizontal>
    </UI.Horizontal>
  );
};

export default Header;