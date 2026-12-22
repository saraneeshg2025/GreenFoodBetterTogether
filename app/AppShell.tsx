import Link from "next/link";
import { Bell, ChevronDown, Gift, HeartHandshake, HelpCircle, Home, Leaf, MapPin, Search, Settings, ShoppingBag, Store, Truck, Users } from "lucide-react";

export default function AppShell({ active = "Home", children }: { active?: string; children: React.ReactNode }) {
  const nav = [
    ["Home","/",Home],["Discover","/restaurants",Search],["My groups","/group/room",Users],
    ["Orders","/orders",ShoppingBag],["Rewards","/rewards",Gift],["Support","/support",HelpCircle]
  ] as const;
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <Link className="brand" href="/"><span className="brand-mark"><Leaf size={20} fill="currentColor" /></span><span>Campus<span>Sync</span></span></Link>
        <nav className="side-nav">
          {nav.map(([label,href,Icon]) => <Link className={active===label?"active":""} href={href} key={label}><Icon size={17}/><span>{label}</span></Link>)}
        </nav>
        <div className="side-footer">
          <nav className="side-nav" style={{marginBottom:12}}>
            <Link href="/restaurant"><Store size={17}/><span>Restaurant</span></Link>
            <Link href="/delivery"><Truck size={17}/><span>Delivery</span></Link>
            <Link href="/admin"><Settings size={17}/><span>Admin</span></Link>
          </nav>
          <Link className="profile-mini" href="/profile" style={{textDecoration:"none",color:"inherit"}}>
            <span className="avatar">AK</span><div><strong>Aarav Kumar</strong><small>Student account</small></div>
          </Link>
        </div>
      </aside>
      <section className="app-main">
        <header className="topbar">
          <div className="campus-select"><MapPin size={17}/><span>Delivering to</span><strong>Green Hostel, Block B</strong><ChevronDown size={14}/></div>
          <div className="top-actions"><Link className="icon-btn" href="/restaurants" aria-label="Search"><Search size={17}/></Link><Link className="icon-btn" href="/support" aria-label="Notifications"><Bell size={17}/></Link></div>
        </header>
        {children}
      </section>
    </main>
  );
}
