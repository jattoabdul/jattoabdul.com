import './speaking.css';
import './talk.css';

// Talk detail pages. Server-rendered, no browser globals.
export const talks={
 'mssn-kwara-ivc-2026':{
  title:'Building Sustainable Livelihoods in the 21st Century',
  fullTitle:'Career Development, Employability and Entrepreneurship: Building Sustainable Livelihoods in the 21st Century',
  host:'Muslim Students’ Society of Nigeria, Kwara State Area Unit',
  event:'51st Islamic Vacation Course, Enlightenment session',
  date:'2026-12-27',
  format:'Webinar',
  ebook:{title:'Become Someone Worth Paying',href:'/downloads/become-someone-worth-paying.pdf',size:'1.2 MB',pages:50,cover:'/assets/personal/speaking/talks/become-someone-worth-paying-cover.jpg'},
  slides:{href:'/downloads/building-sustainable-livelihoods-slides.pdf',size:'0.7 MB',count:60},
 },
};

const chapters=[
 ['What is wealth, really?','Wealth as revelation defines it, two misconceptions about money and piety, and why a livelihood today looks more like a farm than a ladder.'],
 ['Skill is your capital','The scholars who lived from their crafts, what Allah taught Dawud about iron, skills that compound, finding a mentor and choosing a direction.'],
 ['Trust gets you hired','How al-Amin got his first opportunity, building proof of work before your first job, communication, and reputation as an amanah.'],
 ['Create value, and keep it halal','How traders carried Islam to West Africa, starting with a problem, selling to ten before you borrow for a hundred, and staying clear of quick money and riba.'],
 ['Make it last','What the Prophet ﷺ feared for us, effort with tawakkul, generosity that starts at home, saving, and building something that outlives you.'],
 ['Your 90-day plan','A plan for students, graduates and corps members, and people already working, with a page to write your own first step.'],
];

const longDate=d=>new Intl.DateTimeFormat('en',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(d+'T12:00:00Z'));

export function TalkPage({slug}){const t=talks[slug];return <div className="s-page t-page">
<section className="t-arrival s-contained"><a className="p-text-link" href="/speaking">← Speaking</a>
<h1>Building a<br/>livelihood that<br/><em>lasts.</em></h1>
<p className="t-lead">A talk for students, graduates, corps members and young professionals on growing a halal livelihood: becoming useful, being trusted, creating value people pay for, and making it last.</p>
<p className="t-meta">{t.host} · {t.event} · {t.format} · <time dateTime={t.date}>{longDate(t.date)}</time></p>
<div className="s-actions"><a className="p-button" href={t.ebook.href} download>Download the ebook ↓</a><a className="p-text-link" href={t.slides.href} download>Download the slides ↓</a></div></section>

<section className="t-idea s-contained"><p>If you keep one sentence from the talk, keep this one.</p><blockquote>Become someone worth paying, and stay someone worth trusting.</blockquote><p>Worth paying is about skill and value: what you can do for people. Worth trusting is about character: who you are while you do it. As Muslims, we need both, and we have no permission to trade the second for the first.</p></section>

<section className="t-ebook s-contained" id="ebook"><a className="t-cover" href={t.ebook.href} download><img src={t.ebook.cover} alt={'Cover of the ebook '+t.ebook.title} width="900" height="1275" loading="lazy"/></a>
<div><h2>Read the whole<br/>talk at your<br/><em>own pace.</em></h2>
<p><b>{t.ebook.title}</b> is a short guide written to go with the talk. It covers everything we spoke about, including the parts we had to shorten on the night, with notes that explain key words and ideas, the sources for every Qur’an verse and hadith, and one small step to take at the end of each chapter.</p>
<ol className="t-chapters">{chapters.map(([h,p])=><li key={h}><h3>{h}</h3><p>{p}</p></li>)}</ol>
<p className="t-small">It also includes answers to the questions young Muslims often ask about careers and money. {t.ebook.pages} pages, PDF, {t.ebook.size}, sized to read on a phone.</p>
<a className="p-button" href={t.ebook.href} download>Download the ebook ↓</a></div></section>

<section className="t-slides s-contained"><h2>The slides from<br/>the <em>session.</em></h2><p>All {t.slides.count} slides as I presented them, including each verse and hadith in Arabic with its meaning. Each section of the ebook shows the slide numbers it matches, so you can read the two side by side.</p><a className="p-text-link" href={t.slides.href} download>Download the slides, PDF, {t.slides.size} ↓</a></section>

<section className="s-invite s-contained"><h2>Bring this conversation<br/>to your <em>community.</em></h2><p>I speak with student societies, masjids and community groups about career, character and faith. Tell me who you are bringing together and what they are navigating.</p><a className="p-button" href="/speaking#invite">Invite me to speak ↗</a></section>
</div>}
