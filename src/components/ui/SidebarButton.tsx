import { FavoriteContext } from "@/app/context/FavoriteContext";
import type { LucideIcon } from "lucide-react";
import { use } from "react";
import { Link } from "react-router";

interface Props {
  to: string;
  label:string;
  Icon: LucideIcon;
}
export const SidebarButton = ({to,label,Icon}:Props) => {
  const {favoritesLength} = use(FavoriteContext);
  return (
    <Link key={to} to={to}
      className="flex items-center gap-3 rounded-2xl px-3 py-3 font-display text-md tracking-wider transition hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
    >
      <Icon className="h-5 w-5 shrink-0" />
      <span>{label}</span>
      {(label === "Favorites") ? (<span>{favoritesLength}</span>) : ('')}
    </Link>
  )
}
