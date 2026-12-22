import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, ChevronDown, Clock3, Leaf, MapPin, Search, ShieldCheck, Star, Users } from "lucide-react";

export default function Home() {
  return (
    <main className="landing">
      <nav className="nav">
        <Link className="brand" href="/" aria-label="CampusSync home">
          <span className="brand-mark"><Leaf size={22} fill="currentColor" /></span>
          <span>Campus<span>Sync</span></span>
        </Link>
        <div className="nav-links"><a href="#how">How it works</a><a href="#colleges">For colleges</a><a href="#partners">Partner with us</a></div>
        <div className="nav-actions"><Link className="text-btn" href="/login">Log in</Link><Link className="primary-btn small" href="/register">Get started <ArrowRight size={16} /></Link></div>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span><BadgeCheck size={14} /></span> Built for campus life</div>
          <h1>Good food.<br />Better <em>together.</em></h1>
          <p>Discover local favourites, create group orders with friends, and get everything delivered across your campus.</p>
          <div className="search-box">
            <div className="search-field"><MapPin size={20} /><div><small>Delivery location</small><strong>Green Hostel, Block B</strong></div><ChevronDown size={16} /></div>
            <Link href="/student" className="search-action" aria-label="Explore restaurants"><Search size={20} /><span>Find food</span></Link>
          </div>
          <div className="trust-row"><div className="avatars"><span>AK</span><span>RM</span><span>JS</span><span>+2k</span></div><div><div className="stars">★★★★★</div><p>Trusted by 2,000+ students</p></div></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo" role="img" aria-label="Fresh campus meal">
            <div className="floating-card rating-card"><span className="rating-icon"><Star size={18} fill="currentColor" /></span><div><strong>4.8</strong><small>Campus favourite</small></div></div>
            <div className="floating-card group-card"><div className="mini-avatars"><span>AR</span><span>MK</span><span>SD</span></div><div><strong>7 friends joined</strong><small>Lunch group · 12 mins left</small></div></div>
          </div>
        </div>
      </section>

      <section className="stats" id="how">
        <div><strong>50+</strong><span>Campus restaurants</span></div><div><strong>12 min</strong><span>Average delivery</span></div><div><strong>₹240</strong><span>Saved per group</span></div><div><strong>18k</strong><span>Orders this month</span></div>
      </section>

      <section className="features">
        <div className="feature-heading"><span>WHY CAMPUSSYNC</span><h2>Made for the way<br />campus eats.</h2></div>
        <div className="feature-grid">
          <article><div className="feature-icon"><Users /></div><h3>Order as a group</h3><p>Create a shared cart, invite friends, and pay separately. No awkward spreadsheets.</p></article>
          <article><div className="feature-icon orange"><Clock3 /></div><h3>Smarter delivery</h3><p>Campus-aware batches get your food faster while cutting delivery costs.</p></article>
          <article><div className="feature-icon blue"><ShieldCheck /></div><h3>Safe & verified</h3><p>College-verified accounts and transparent restaurant partners you can trust.</p></article>
        </div>
      </section>
      <footer id="partners"><div className="brand footer-brand"><span className="brand-mark"><Leaf size={20} fill="currentColor" /></span><span>Campus<span>Sync</span></span></div><p>One Campus. One Community. Smarter Food Ordering.</p><Building2 size={18} /><span id="colleges">For colleges across India</span></footer>
    </main>
  );
}
