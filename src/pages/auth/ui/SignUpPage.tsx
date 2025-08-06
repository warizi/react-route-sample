import { ROUTES_URL } from "@/shared/constants";
import UI from "@/shared/ui";
import { Link } from "react-router-dom";

function SignUpPage() {
  return (
    <UI.Vertical justify="center" align="center" className="w-full h-screen bg-slate-200">
      <UI.Vertical align="center" className="bg-slate-800 w-[350px] rounded-lg shadow-lg p-8">
        <UI.Heading level={1} className="text-white mb-4">
          회원가입
        </UI.Heading>
        <input
          type="text"
          placeholder="아이디"
          className="w-full p-2 mb-4 rounded bg-slate-700 text-white outline-none"
        />
        <input
          type="password"
          placeholder="비밀번호"
          className="w-full p-2 mb-2 rounded bg-slate-700 text-white outline-none"
        />
        <input
          type="password"
          placeholder="비밀번호 확인"
          className="w-full p-2 mb-4 rounded bg-slate-700 text-white outline-none"
        />
        <UI.Horizontal className="text-gray-400 mb-4 text-[12px]">
          <Link to={ROUTES_URL.LOGIN} className="hover:text-white">
            이미 계정이 있으신가요? 로그인
          </Link>
        </UI.Horizontal>
        <button className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
          회원가입
        </button>
      </UI.Vertical>
    </UI.Vertical>
  );
};

export default SignUpPage;