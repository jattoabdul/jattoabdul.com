export const siteOrigin='https://jattoabdul.com';
// Per-page 1200×630 share image, built by scripts/build-share-images.mjs into public/og.
export const shareImageKey=path=>path==='/'?'home':path.replace(/^\/|\/$/g,'').replace(/\//g,'--');
export const shareImage=path=>'/og/'+shareImageKey(path)+'.jpg';
export const pages={
 '/':['Jatto Abdul · Engineer, Entrepreneur, Mentor & Author','I build software, share ideas, and mentor people navigating career, character, and faith, so they can grow without losing themselves.'],
 '/about':['About · Jatto Abdul','From growing up in Ilorin to engineering, entrepreneurship and life in Canada. The people, lessons and foundations behind my work.'],
 '/writing':['Writing | Jatto Abdul','Essays, poetry, notes and a book in progress. Writing about work, faith, character, and the things I am learning along the way.'],
 '/notes':['Notes | Jatto Abdul','Short observations and weekly reflections on building software, making decisions, and growing without losing yourself.'],
 '/speaking':['Speaking | Jatto Abdul','Videos and conversations about engineering, career, character and faith. Watch my work or invite me to speak.'],
 '/speaking/mssn-kwara-ivc-2026':['Building a Livelihood That Lasts | Speaking | Jatto Abdul','My talk at the MSSN Kwara 51st Islamic Vacation Course on career, employability and halal entrepreneurship. Download the free ebook and slides.'],
 '/videos':['Videos | Jatto Abdul','Explore my published videos, spoken word and conversations about work, life and faith.'],
 '/mentoring':['Mentoring | Jatto Abdul','Find a place to begin through practical writing, conversations and informal guidance on career, character and faith.'],
 '/building':['Building | Jatto Abdul','Explore the software I build, including Deendemy and Discova, and my engineering contributions with teams.'],
 '/building/deendemy':['Deendemy | Building | Jatto Abdul','How I am building Deendemy, a home online for masjids, schools and academies, with classes, admissions, giving and membership in one place.'],
 '/building/discova':['Discova | Building | Jatto Abdul','How I am building a calmer way to discover and read useful engineering ideas with Discova.'],
 '/building/trustkarry':['TrustKarry | Building | Jatto Abdul','My work as founding engineer on TrustKarry, connecting senders and travellers through clearer handoff workflows.'],
 '/press':['Press & Brand · Jatto Abdul','Download my press kit and website brand guide, find a short bio and host introduction, or get in touch about a conversation.'],
 '/contact':['Contact | Jatto Abdul','Get in touch with Jatto Abdul about engineering work, speaking, mentoring, or a question you would like to explore.'],
 '/books/present-without-performing':['Present Without Performing | Jatto Abdul','A book in progress about finding your voice and sharing your work without losing yourself. Working title; coming soon.'],
};
export const redirects={
 '/newsletter':'/writing#newsletter',
 '/downloads/jatto-abdul-press-kit-v2.3.pdf':'/downloads/jatto-abdul-press-kit-v2.5.pdf',
 '/downloads/jatto-abdul-press-kit-v2.4.pdf':'/downloads/jatto-abdul-press-kit-v2.5.pdf',
 '/projects':'/building','/projects/discova':'/building/discova','/projects/trustkarry':'/building/trustkarry',
 '/projects/minerva':'/building#minerva','/projects/fera':'/building#fera','/projects/heroshe':'/building#heroshe','/projects/ai-experiments':'/building#experiments',
};
export function setMetadata(path,title,description,{article=false,date,missing=false}={}){
 document.title=title;
 const meta=(key,value,property=false)=>{const attr=property?'property':'name';let el=document.head.querySelector(`meta[${attr}="${key}"]`);if(!el){el=document.createElement('meta');el.setAttribute(attr,key);document.head.append(el)}el.content=value;};
 meta('description',description);meta('og:title',title,true);meta('og:description',description,true);meta('og:type',article?'article':'website',true);meta('og:url',siteOrigin+path,true);meta('og:image',siteOrigin+shareImage(path),true);meta('twitter:card','summary_large_image');meta('twitter:title',title);meta('twitter:description',description);meta('twitter:image',siteOrigin+shareImage(path));
 if(article&&date)meta('article:published_time',date,true);
 let canonical=document.head.querySelector('link[rel="canonical"]');if(missing){canonical?.remove();meta('robots','noindex,nofollow');return;}
 if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.append(canonical)}canonical.href=siteOrigin+path;
}
