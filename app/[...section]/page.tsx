import Link from "next/link";
import { ArrowRight, Bell, Gift, MessageCircle, PackageCheck, Search, Settings, Star, Users } from "lucide-react";
import AppShell from "../AppShell";

export const instant = false;

const titles: Record<string,[string,string]> = {
 restaurants:["Restaurant discovery","Find food loved by your campus"],orders:["Your orders","Track recent and past orders"],rewards:["Campus rewards","Points, challenges and campus offers"],
 profile:["Student profile","Manage your account and preferences"],support:["Help & support","We are here when you need us"],"forgot-password":["Reset password","We will send a secure reset link"],
 "group/create":["Create a group order","Set up a meal with your friends"],"group/room":["Your group order","Lunch at the amphitheatre"],cart:["Your cart","Review your individual items"],checkout:["Checkout","Choose how you want to pay"],tracking:["Order tracking","Your order is on the way"],restaurant:["Restaurant partner","Manage menu, orders and sales"],delivery:["Delivery partner","View and manage deliveries"],admin:["CampusSync admin","College and platform operations"]
};

export default async function Section({params}:{params:Promise<{section:string[]}>}) {
  const {section}=await params;
  const key=Array.isArray(section)?section.join("/"):section;
  const [title,subtitle]=titles[key]??[key.replace(/-/g," ").replace(/\b\w/g,c=>c.toUpperCase()),"Explore CampusSync"];
  const active = key==="rewards"?"Rewards":key==="orders"?"Orders":key==="restaurants"?"Discover":"Home";
  return <AppShell active={active}><div className="content"><div className="welcome"><div><p>CampusSync</p><h1>{title}</h1></div></div><section className="section-card" style={{minHeight:180}}>
    {key==="restaurants" ? <><div className="card-head"><h2>{subtitle}</h2><div style={{display:"flex",gap:8}}><button className="icon-btn"><Search size={16}/></button><button className="icon-btn"><Settings size={16}/></button></div></div><div className="restaurant-row">
      {[
        ["The Spice Route","North Indian · Biryani","4.8","18–25 min","https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=500&q=80"],
        ["Bowl Theory","Healthy · Bowls · Salads","4.7","15–20 min","https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80"],
        ["Campus Crust","Pizza · Italian · Fast food","4.6","20–28 min","https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80"]
      ].map(r=> <Link className="restaurant-card" href="/restaurants" key={r[0]}><img src={r[4]} alt={r[0]}/><div className="restaurant-info"><h3>{r[0]}</h3><p>{r[1]}</p><div className="restaurant-meta"><span className="rating-pill">★ {r[2]}</span><strong>{r[3]}</strong></div></div></Link>)}</div></> :
    key==="rewards" ? <><div className="card-head"><h2>1,840 reward points</h2><span className="rating-pill">Gold tier</span></div><div className="bottom-grid"><div className="section-card" style={{border:0,background:"#fff7ee"}}><Gift size={28} color="#FC8019"/><h3 style={{marginBottom:4}}>Free campus delivery</h3><p style={{fontSize:12,color:"#8d7b6b"}}>Redeemable for 400 points</p></div><div className="section-card" style={{border:0,background:"#edf7f1"}}><Star size={28} color="#0B6B45"/><h3 style={{marginBottom:4}}>5 group orders</h3><p style={{fontSize:12,color:"#728078"}}>Complete 2 more this week</p></div></div></> :
    key==="orders" ? <><div className="card-head"><h2>{subtitle}</h2><Link href="/tracking">Track live order <ArrowRight size={12}/></Link></div>{["The Spice Route","Bowl Theory","Campus Crust"].map((n,i)=><div className="order-line" key={n}><PackageCheck size={23} color="#0B6B45"/><div><strong>{n}</strong><small>{i===0?"Today · Preparing":i===1?"Yesterday · Delivered":"Dec 17 · Delivered"}</small></div><span className="status">{i===0?"Preparing":"Delivered"}</span></div>)}</> :
    key==="support" ? <><div className="card-head"><h2>{subtitle}</h2><MessageCircle size={20}/></div><div className="field"><label>What do you need help with?</label><input placeholder="Search help topics"/></div><div className="category-row"><div className="category">📦<b>Orders</b></div><div className="category">💳<b>Payments</b></div><div className="category">🍽️<b>Restaurants</b></div></div></> :
    key==="group/room" ? <><div className="card-head"><h2>Lunch at the amphitheatre</h2><span className="rating-pill">Closes in 12 min</span></div><p style={{color:"#87938d",fontSize:12}}>Shared group cart · 6 members · Green Hostel, Block B</p><div className="group-progress" style={{background:"#e9eee9"}}><div style={{background:"#16A36A",width:"68%"}}/></div><div className="member-row" style={{color:"#26372f"}}><strong>₹1,284 total</strong><span style={{color:"#728078"}}>₹214 per member</span></div><div className="group-actions" style={{marginTop:18}}><Link className="primary-btn" href="/cart" style={{background:"#0B6B45",color:"white"}}>Review cart</Link><button style={{background:"#edf7f1",color:"#0B6B45"}}>Copy invite</button></div></> :
    <><div className="card-head"><h2>{subtitle}</h2><Link href="/student">Back to dashboard <ArrowRight size={12}/></Link></div><p style={{color:"#87938d",lineHeight:1.7,maxWidth:650}}>This demo screen is ready for your {title.toLowerCase()} workflow. The core student journey includes discovery, group creation, shared cart, checkout, order tracking and rewards.</p><div className="bottom-grid"><div className="section-card" style={{border:0,background:"#edf7f1"}}><Users size={22} color="#0B6B45"/><h3>Campus community</h3><p style={{fontSize:12,color:"#728078"}}>2,148 active students</p></div><div className="section-card" style={{border:0,background:"#fff7ee"}}><Bell size={22} color="#FC8019"/><h3>Live activity</h3><p style={{fontSize:12,color:"#728078"}}>18 group orders today</p></div></div></>}
  </section></div></AppShell>;
}
