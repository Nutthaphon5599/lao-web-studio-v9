import Image from 'next/image';
import Script from 'next/script';
import { portfolio } from '@/lib/content';
import QuoteForm from './QuoteForm';

export default function HomePage({ locale, t }) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://soft-medovik-2191fa.netlify.app';
  const schema = { '@context':'https://schema.org','@type':'ProfessionalService',name:'Lao Web Studio',url:siteUrl,logo:`${siteUrl}/logo.png`,areaServed:'Laos',telephone:'+8562052811825',sameAs:[process.env.NEXT_PUBLIC_FACEBOOK_URL || 'https://www.facebook.com/'],description:t.metaDescription };
  return <main>
    <Script id="business-schema" type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}} />
    <nav className="nav"><div className="container navInner">
      <a className="brand" href="#home"><Image src="/logo.png" width={52} height={52} alt="Lao Web Studio" priority/><span>Lao Web Studio<small>WE BUILD WEBSITES</small></span></a>
      <div className="menu">{t.nav.map((label,i)=><a key={label} href={`#${['services','portfolio','process','pricing','contact'][i]}`}>{label}</a>)}</div>
      <div className="langs">{['lo','th','en'].map(code=><a className={locale===code?'active':''} key={code} href={`/${code}`} hrefLang={code}>{code.toUpperCase()}</a>)}</div>
    </div></nav>

    <header className="hero" id="home"><div className="container heroGrid">
      <div><span className="eyebrow">LAO WEB STUDIO · VIENTIANE</span><h1>{t.hero}</h1><p>{t.sub}</p><div className="actions"><a className="button primary" href="#contact">{t.quote}</a><a className="button secondary" href="#portfolio">{t.work}</a></div><div className="trust">{t.trust.map(v=><span key={v}>✓ {v}</span>)}</div></div>
      <div className="heroVisual"><div className="glow"/><div className="logoCard"><Image src="/logo.png" width={620} height={620} alt="Lao Web Studio logo" priority/></div><span className="float f1">SEO & Google</span><span className="float f2">Mobile First</span></div>
    </div></header>

    <section id="services"><div className="container"><div className="sectionHead"><span className="eyebrow">SERVICES</span><h2>{t.servicesTitle}</h2><p>{t.servicesLead}</p></div><div className="cards">{t.services.map((item,i)=><article className="card" key={item.title}><div className="icon">{['🌐','🍽️','🔎','⚙️','💬','🛡️'][i]}</div><h3>{item.title}</h3><p>{item.desc}</p></article>)}</div></div></section>

    <section className="dark" id="portfolio"><div className="container"><div className="sectionHead"><span className="eyebrow light">REAL PROJECT</span><h2>{t.portfolioTitle}</h2><p>{t.portfolioLead}</p></div><div className="portfolioList">{portfolio.map(item=><article className="portfolioCard" key={item.id}><div className="portfolioImage"><Image src={item.image} width={1200} height={750} alt={item.title[locale]||item.title.lo}/></div><div><span className="projectTag">Restaurant · 3 Languages · SEO</span><h3>{item.title[locale]||item.title.lo}</h3><p>{item.description[locale]||item.description.lo}</p><ul className="featureList">{t.projectFeatures.map(v=><li key={v}>✓ {v}</li>)}</ul><a className="button primary" href={item.url} target="_blank" rel="noreferrer">{t.openWebsite}</a></div></article>)}</div></div></section>

    <section id="process"><div className="container"><div className="sectionHead"><span className="eyebrow">PROCESS</span><h2>{t.processTitle}</h2></div><div className="steps">{t.steps.map((item,i)=><article className="step" key={item.title}><span>{String(i+1).padStart(2,'0')}</span><h3>{item.title}</h3><p>{item.desc}</p></article>)}</div></div></section>

    <section id="pricing"><div className="container"><div className="sectionHead"><span className="eyebrow">PRICING</span><h2>{t.pricingTitle}</h2><p>{t.pricingLead}</p></div><div className="cards pricing">{t.packages.map((p,i)=><article className={`card ${i===1?'featured':''}`} key={p.name}>{i===1&&<span className="popular">{t.popular}</span>}<h3>{p.name}</h3><strong>{p.price}</strong><p>{p.desc}</p><ul className="featureList darkText">{p.features.map(v=><li key={v}>✓ {v}</li>)}</ul><a className={`button ${i===1?'primary':'secondary'}`} href="#contact">{t.quote}</a></article>)}</div><p className="priceNote">{t.priceNote}</p></div></section>

    <section className="contactSection" id="contact"><div className="container contactGrid"><div className="contactPanel"><span className="eyebrow light">CONTACT</span><h2>{t.contactTitle}</h2><p>{t.contactLead}</p><div className="contactLinks"><a href="tel:+8562052811825">☎ 020 5281 1825</a><a href="https://wa.me/8562052811825" target="_blank" rel="noreferrer">WhatsApp</a><a href={process.env.NEXT_PUBLIC_FACEBOOK_URL || 'https://www.facebook.com/'} target="_blank" rel="noreferrer">Facebook</a></div><p className="small">{t.responseTime}</p></div><QuoteForm t={t.form}/></div></section>

    <footer><div className="container footerRow"><div><strong>Lao Web Studio</strong><small>{t.footer}</small></div><div className="footerLinks"><a href="#services">{t.nav[0]}</a><a href="#portfolio">{t.nav[1]}</a><a href={`/${locale}/admin/login`}>Admin</a></div></div></footer>
  </main>;
}
