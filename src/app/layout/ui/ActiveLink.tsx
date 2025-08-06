import { Link } from "react-router-dom";

interface ActiveLinkProps {
  to: string;
  title: string;
  className?: string;
  isActive?: boolean;
}
function ActiveLink({ to, title, className, isActive }: ActiveLinkProps) {
  return (
    <Link to={to} className={`block hover:bg-slate-900 p-2 ${isActive ? "bg-slate-900" : ""} ${className}`}>
      {title}
    </Link>
  );
};

export default ActiveLink;