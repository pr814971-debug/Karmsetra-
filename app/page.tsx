
"use client";

import Link from "next/link";
import {useMemo,useState} from "react";
import {
  Search,MapPin,ArrowRight,ShieldCheck,Star,
  Building2,Wrench,Scissors,ChefHat,Code2,Sparkles,
  BriefcaseBusiness,CheckCircle2,Menu,X,PlayCircle
} from "lucide-react";
import {pros,categories,jobs} from "@/lib/data";

export default function Home(){
  const[q,setQ]=useState("");
  const[city,setCity]=useState("");
  const[cat,setCat]=useState("All skills");
  const[menu,setMenu]=useState(false);

  const filtered=useMemo(()=>pros.filter(p=>
    (cat==="All skills"||p.category===cat)&&
    (`${p.name} ${p.role} ${p.skills.join(" ")}`.toLowerCase().includes(q.toLowerCase()))&&
    (!city||`${p.city} ${p.state}`.toLowerCase().includes(city.toLowerCase()))
  ),[q,city,cat]);

  return <main>
    <header className="nav wrap">
      <Link href="/" className="brand">
        <span className="brandmark">K</span>
        <span>KARM<span className="violet">SETRA</span><small>कर्म से अवसर तक</small></span>
      </Link>

      <nav className={menu?"navlinks show":"navlinks"}>
        <a href="#discover">Find professionals</a>
        <a href="#how">How it works</a>
        <a href="#jobs">Jobs</a>
        <Link href="/join">Join as professional</Link>
      </nav>

      <div className="navright">
        <Link href="/customer/login" className="textlink">Customer Login</Link>
        <Link href="/professional/login" className="textlink">Professional Login</Link>
        <Link href="/join" className="btn sm">Get started <ArrowRight size={15}/></Link>
      </div>

      <button className="menubtn" onClick={()=>setMenu(!menu)}>
        {menu?<X/>:<Menu/>}
      </button>
    </header>

    <section className="hero">
      <div className="wrap heroGrid">
        <div>
          <div className="eyebrow"><span/> INDIA'S DIGITAL SKILLS & WORK MARKETPLACE</div>
          <h1>Real skills.<br/><em>Real people.</em><br/>Real opportunities.</h1>
          <p className="lead">Discover trusted local professionals, see their actual work, book a service or build your own digital skill identity.</p>

          <form className="searchbar" onSubmit={e=>{
            e.preventDefault();
            document.getElementById("discover")?.scrollIntoView({behavior:"smooth"});
          }}>
            <div><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Plumber, electrician, video editor..."/></div>
            <div className="loc"><MapPin/><input value={city} onChange={e=>setCity(e.target.value)} placeholder="City or location"/></div>
            <button className="btn">Find talent <ArrowRight size={16}/></button>
          </form>

          <div className="trust">
            <span><CheckCircle2/> Work samples before booking</span>
            <span><CheckCircle2/> Customer reviews</span>
          </div>
        </div>

        <div className="heroVisual">
          <div className="heroBlob"/>
          <div className="mockProfile">
            <div className="verified"><ShieldCheck/> VERIFIED SKILL PROFILE</div>
            <div className="avatar big">RK</div>
            <h3>Rahul Kumar</h3>
            <p>Electrician · Patna</p>
            <div className="rating"><Star fill="currentColor"/> 4.9 <small>· 28 reviews</small></div>
            <div className="sample"><span>WORK SAMPLES</span><div><b>Wiring</b><b>Installation</b><b>Repair</b></div></div>
            <div className="profilefoot">View digital profile <ArrowRight/></div>
          </div>
          <div className="floatTag one"><ShieldCheck/> Verified work</div>
          <div className="floatTag two"><PlayCircle/> Video portfolio</div>
        </div>
      </div>
    </section>

    <div className="wrap valuebar">
      <div><b>One digital profile</b><small>Your skills and work in one place</small></div>
      <div><b>Discover nearby talent</b><small>Search by skill and location</small></div>
      <div><b>Book with confidence</b><small>Samples, reviews and clear pricing</small></div>
      <div><b>Grow your livelihood</b><small>From local work to bigger careers</small></div>
    </div>

    <section className="section wrap" id="discover">
      <div className="sectionTitle">
        <div><div className="eyebrow dark">DISCOVER SKILLED PEOPLE</div><h2>Find the right person<br/><em>for every kind of work.</em></h2></div>
        <p>Browse real people, explore their work samples and contact them directly or send a booking request.</p>
      </div>
      <div className="chips">
        {categories.map(c=><button key={c} className={cat===c?"chip active":"chip"} onClick={()=>setCat(c)}>{c}</button>)}
      </div>
      <div className="proGrid">
        {filtered.slice(0,8).map(p=><Link href={`/professional/${p.id}`} className="proCard" key={p.id}>
          <div className="proTop"><div className="avatar">{p.avatar}</div><div className="proName"><b>{p.name}</b><small>{p.role}</small></div>{p.verified&&<span className="verify"><ShieldCheck size={15}/></span>}</div>
          <div className="proMeta"><span><MapPin/>{p.city}</span><span className="rating"><Star fill="currentColor"/>{p.rating} <small>({p.reviews})</small></span></div>
          <p>{p.bio}</p>
          <div className="workSamples"><span>WORK SAMPLES</span><div>{p.work.slice(0,3).map(w=><i key={w}>{w}</i>)}</div></div>
          <div className="proBottom"><span>From <b>₹{p.price}</b> / {p.unit}</span><strong>View profile <ArrowRight/></strong></div>
        </Link>)}
      </div>
      {filtered.length===0&&<div className="empty">No sample profiles match your search. Try another skill or city.</div>}
      <div className="center"><Link href="/professionals" className="btn outline">Explore all professionals <ArrowRight size={16}/></Link></div>
    </section>

    <section className="darkSection" id="how">
      <div className="wrap">
        <div className="sectionTitle light">
          <div><div className="eyebrow">HOW KARMSETRA WORKS</div><h2>From skill to income.<br/><em>It's your journey.</em></h2></div>
          <p>Whether you are a neighbourhood worker, freelancer or a growing company, KarmSetra gives your work a digital home.</p>
        </div>
        <div className="steps">
          <div><span>01</span><h3>Create your profile</h3><p>Add skills, experience, location, photos and videos of your work.</p></div>
          <div><span>02</span><h3>Get discovered</h3><p>Customers and companies find you by skill, category and location.</p></div>
          <div><span>03</span><h3>Get work & reviews</h3><p>Receive calls and booking requests. Build trust with genuine reviews.</p></div>
          <div><span>04</span><h3>Grow your future</h3><p>Build a track record, earn more and access bigger opportunities.</p></div>
        </div>
      </div>
    </section>

    <section className="section wrap" id="jobs">
      <div className="sectionTitle">
        <div><div className="eyebrow dark">BEYOND LOCAL SERVICES</div><h2>Small work today.<br/><em>Bigger opportunities tomorrow.</em></h2></div>
        <p>Companies can discover skilled people and post openings for full-time, part-time and remote work.</p>
      </div>
      <div className="jobGrid">
        {jobs.map(j=><div className="jobCard" key={j.id}>
          <div className="jobIcon"><Building2/></div><span className="jobType">{j.type}</span>
          <h3>{j.title}</h3><b>{j.company}</b>
          <p><MapPin/> {j.city} <span>·</span> {j.salary}</p>
          <Link href="/join">View opportunity <ArrowRight/></Link>
        </div>)}
      </div>
      <div className="cta">
        <div><div className="eyebrow">YOUR SKILL HAS VALUE</div><h2>Don't just tell people<br/><em>what you can do. Show them.</em></h2><p>Create your free KarmSetra profile and let your work speak.</p></div>
        <Link href="/join" className="btn">Create my skill profile <ArrowRight/></Link>
      </div>
    </section>

    <footer>
      <div className="wrap foot">
        <div className="brand"><span className="brandmark">K</span><span>KARM<span className="violet">SETRA</span><small>कर्म से अवसर तक</small></span></div>
        <p>Every skill deserves an opportunity.</p>
        <div>
          <Link href="/professionals">Find professionals</Link>
          <Link href="/join">Join as professional</Link>
          <Link href="/customer/login">Customer Login</Link>
          <Link href="/professional/login">Professional Login</Link>
          <Link href="/dashboard">Dashboard</Link>
        </div>
        <small>© {new Date().getFullYear()} KarmSetra · Demo MVP</small>
      </div>
    </footer>
  </main>;
}
