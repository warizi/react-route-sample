import { ROUTES_URL } from "@/shared/constants";
import UI from "@/shared/ui";
import { Link } from "react-router-dom";

function LoginPage() {
  return (
    <UI.Vertical justify="center" align="center" className="w-full h-screen bg-slate-200">
      <UI.Vertical align="center" className="bg-slate-800 w-[350px] rounded-lg shadow-lg p-8">
        <UI.Heading level={1} className="text-white mb-4">
          로그인
        </UI.Heading>
        <input
          type="text"
          placeholder="아이디"
          className="w-full p-2 mb-2 rounded bg-slate-700 text-white outline-none"
        />
        <input
          type="password"
          placeholder="비밀번호"
          className="w-full p-2 mb-4 rounded bg-slate-700 text-white outline-none"
        />
        <UI.Horizontal className="text-gray-400 mb-4 text-[12px] gap-4">
          <Link to={ROUTES_URL.SIGNUP} className="hover:text-white">
            회원가입
          </Link>
          <Link to={ROUTES_URL.DASHBOARD} className="hover:text-white">
            홈으로
          </Link>
        </UI.Horizontal>
        <button className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
          로그인
        </button>
      </UI.Vertical>
    </UI.Vertical>
  );
};

export default LoginPage;