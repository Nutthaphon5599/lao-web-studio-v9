import './globals.css';

const siteUrl=process.env.NEXT_PUBLIC_SITE_URL||'https://soft-medovik-2191fa.netlify.app';
export const metadata={
 metadataBase:new URL(siteUrl),
 title:{default:'Lao Web Studio | Professional Websites in Laos',template:'%s | Lao Web Studio'},
 description:'Professional web design, SEO and digital solutions for businesses in Laos.',
 keywords:['Lao Web Studio','website Laos','web design Vientiane','ສ້າງເວັບໄຊທ໌','รับทำเว็บไซต์ลาว'],
 alternates:{canonical:'/',languages:{'lo-LA':'/lo','th-TH':'/th','en':'/en'}},
 icons:{icon:'/logo.png',apple:'/logo.png'},
 openGraph:{type:'website',locale:'lo_LA',url:siteUrl,siteName:'Lao Web Studio',title:'Lao Web Studio',description:'Professional websites for businesses in Laos',images:[{url:'/logo.png',width:1200,height:1200,alt:'Lao Web Studio'}]},
 twitter:{card:'summary_large_image',title:'Lao Web Studio',description:'Professional websites for businesses in Laos',images:['/logo.png']},
 robots:{index:true,follow:true}
};
export default function RootLayout({children}){return <html lang="lo"><body>{children}</body></html>}
