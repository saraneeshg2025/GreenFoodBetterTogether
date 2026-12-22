import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import AppShell from "../AppShell";

const restaurants = [
  {name:"The Spice Route",sub:"North Indian · Biryani",rating:"4.8",time:"18–25 min",img:"https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=500&q=80"},
  {name:"Bowl Theory",sub:"Healthy · Bowls · Salads",rating:"4.7",time:"15–20 min",img:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80"},
  {name:"Campus Crust",sub:"Pizza · Italian · Fast food",rating:"4.6",time:"20–28 min",img:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80"}
];

export default function StudentDashboard() {
  return (
    <AppShell active="Home"><div className="content">
      <div className="welcome"><div><p>Good afternoon, Aarav</p><h1>What are you craving?</h1></div><Link className="primary-btn group-btn" href="/group/create"><Plus size={16}/> Create group</Link></div>
      <div className="category-row">
        {[["🍛","Biryani"],["🍕","Pizza"],["🥗","Healthy"],["🍔","Burgers"],["🥞","Breakfast"],["🍨","Desserts"]].map(([icon,label]) => <Link className="category" href="/restaurants" key={label}><span>{icon}</span>{label}</Link>)}
      </div>
      <div className="dashboard-grid">
        <div>
          <section className="section-card"><div className="card-head"><h2>Popular around campus</h2><Link href="/restaurants">View all <ArrowRight size={12}/></Link></div>
            <div className="restaurant-row">{restaurants.map(r => <Link className="restaurant-card" href="/restaurants" key={r.name}><img src={r.img} alt={r.name}/><div className="restaurant-info"><h3>{r.name}</h3><p>{r.sub}</p><div className="restaurant-meta"><span className="rating-pill">★ {r.rating}</span><strong>{r.time}</strong></div></div></Link>)}</div>
          </section>
          <div className="bottom-grid">
            <section className="section-card"><div className="card-head"><h2>Recent orders</h2><Link href="/orders">View all</Link></div>
              <div className="order-line"><img src={restaurants[0].img} alt=""/><div><strong>Spice Route</strong><small>Yesterday · 1 item</small></div><span className="status">Delivered</span></div>
              <div className="order-line"><img src={restaurants[1].img} alt=""/><div><strong>Bowl Theory</strong><small>Dec 18 · 3 items</small></div><span className="status">Delivered</span></div>
            </section>
            <section className="section-card"><div className="card-head"><h2>Campus rewards</h2><Link href="/rewards">Details</Link></div><div className="rewards"><div><p style={{color:"#87938d",fontSize:11,margin:"0 0 5px"}}>Available points</p><strong style={{fontSize:24}}>1,840</strong><p style={{color:"#87938d",fontSize:10}}>160 points to next reward</p></div><div className="reward-ring"><div>92%</div></div></div></section>
          </div>
        </div>
        <aside>
          <section className="section-card active-group"><div className="card-head"><h2>Lunch at the amphitheatre</h2><Link href="/group/room">Open</Link></div><p style={{fontSize:11,opacity:.8,margin:0}}>The Spice Route · 6 friends</p><div className="group-progress"><div/></div><div className="member-row"><strong>₹1,284 total</strong><span>68% funded</span></div><div className="group-actions"><Link href="/group/room">View group</Link><button>Invite</button></div></section>
          <section className="section-card promo-card"><p style={{textTransform:"uppercase",letterSpacing:1,fontWeight:800,fontSize:9}}>Campus offer</p><h3>Free campus delivery</h3><p>On group orders of ₹700 or more this week.</p><strong>Campus20</strong></section>
        </aside>
      </div>
    </div></AppShell>
  );
}
