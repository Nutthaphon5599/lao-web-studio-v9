import Image from 'next/image';
import { portfolio, posts } from '@/lib/content';

const services = [
  ['🌐', 'Business Website', 'Company and store websites'],
  ['🍽️', 'Restaurant Website', 'Menus, gallery, maps, and booking'],
  ['🔎', 'SEO & Google', 'Search-friendly structure and metadata'],
  ['⚙️', 'CMS Dashboard', 'Manage portfolio and content'],
  ['💬', 'WhatsApp / Messenger', 'Easy customer contact channels'],
  ['🛡️', 'SSL & Security', 'HTTPS and safe authentication']
];
const packages = [
  ['Starter', '1,499,000 ₭', '1–3 pages • Responsive • Basic SEO'],
  ['Business', '2,999,000 ₭', '5–8 pages • Maps • Business SEO'],
  ['Premium', '4,999,000 ₭', 'CMS • Blog • Portfolio • Dashboard']
];

export default function HomePage({ locale, t }) {
  return <main>
    <nav className="nav"><div className="container navInner">
      <a className="brand" href="#home"><Image src="/logo.png" width={54} height={54} alt="Lao Web Studio" priority/><span>Lao Web Studio<small>WE BUILD WEBSITES</small></span></a>
      <div className="menu">{t.nav.map((label, i) => <a key={label} href={`#${['services','portfolio','pricing','blog','contact'][i]}`}>{label}</a>)}</div>
      <div className="langs"><a href="/lo">LO</a><a href="/th">TH</a><a href="/en">EN</a></div>
    </div></nav>
    <header className="hero" id="home"><div className="container heroGrid">
      <div><span className="eyebrow">LAO WEB STUDIO</span><h1>{t.hero}</h1><p>{t.sub}</p><div className="actions"><a className="button primary" href="#contact">{t.quote}</a><a className="button secondary" href="#portfolio">{t.work}</a></div><div className="trust"><span>✓ Luxury Design</span><span>✓ SEO Ready</span><span>✓ Mobile Friendly</span></div></div>
      <div className="heroVisual"><div className="glow"/><div className="logoCard"><Image src="/logo.png" width={620} height={620} alt="Lao Web Studio logo" priority/></div><span className="float f1">Google Ready</span><span className="float f2">Fast & Secure</span></div>
    </div></header>
    <section id="services"><div className="container"><div className="sectionHead"><span className="eyebrow">SERVICES</span><h2>{t.services}</h2></div><div className="cards">{services.map(([icon,title,desc]) => <article className="card" key={title}><div className="icon">{icon}</div><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>
    <section className="dark" id="portfolio"><div className="container"><div className="sectionHead"><span className="eyebrow light">PORTFOLIO</span><h2>{t.portfolio}</h2></div>{portfolio.map(item => <article className="portfolioCard" key={item.id}><div className="portfolioImage"><Image src={item.image} width={1200} height={750} alt={item.title[locale] || item.title.lo}/></div><div><h3>{item.title[locale] || item.title.lo}</h3><p>{item.description[locale] || item.description.lo}</p><a className="button primary" href={item.url} target="_blank" rel="noreferrer">Open Website</a></div></article>)}</div></section>
    <section id="pricing"><div className="container"><div className="sectionHead"><span className="eyebrow">PRICING</span><h2>{t.pricing}</h2></div><div className="cards pricing">{packages.map(([name,price,desc],i)=><article className={`card ${i===1?'featured':''}`} key={name}>{i===1&&<span className="popular">POPULAR</span>}<h3>{name}</h3><strong>{price}</strong><p>{desc}</p><a className={`button ${i===1?'primary':'secondary'}`} href="#contact">{t.quote}</a></article>)}</div></div></section>
    <section id="blog"><div className="container"><div className="sectionHead"><span className="eyebrow">BLOG</span><h2>{t.blog}</h2></div><div className="cards">{posts.map(post => <article className="card" key={post.id}><h3>{post.title[locale] || post.title.lo}</h3><p>{post.excerpt[locale] || post.excerpt.lo}</p></article>)}</div></div></section>
    <section id="contact"><div className="container contactGrid"><div className="contactPanel"><span className="eyebrow light">CONTACT</span><h2>{t.contact}</h2><p>Phone / WhatsApp: 020 5281 1825</p><p>Email: laowebstudio@example.com</p></div><div className="contactCard"><h3>{t.quote}</h3><p>Send project details through WhatsApp. This clean V9 public page does not depend on a database, so it remains available even when Supabase is not configured.</p><a className="button primary" href="https://wa.me/8562052811825" target="_blank" rel="noreferrer">WhatsApp</a></div></div></section>
    <footer><div className="container footerRow"><span>© 2026 Lao Web Studio</span><a href={`/${locale}/admin/login`}>Admin</a></div></footer>
  </main>;
}
