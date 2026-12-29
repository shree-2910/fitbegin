'use client';
import { useState } from 'react';
export const Trainers = () => <section id="trainers" className="trainers">
  <div className="head"><h2>Our Trainers</h2><p>Dedicated to helping you achieve your fitness goals with personalized guidance and motivation.</p></div>
  <div className="tgrid">{[['Alex Carter','Strength Coach'],['Iron Zen','Fitness Coach'],['FlexFuel','Cardio Trainer'],['Andy Joy','Bodybuilding Coach']].map(([n, r], i) =>
    <figure key={n}><img src={`/img/trainer${i}.webp`} alt={n} /><figcaption><b>{n}</b>{r}</figcaption></figure>)}</div>
</section>;
const quotes = [
  ['Celia Almeda','Corporate Professional','#ffc0c0','" Joining this gym has|been the best decision|for my health. The|trainers are incredibly|supportive, and the|group classes keep me|motivated every day! "'],
  ['Caleb Hart','Fitness Enthusiast','#ffdcaa','" The strength and|conditioning program|here has taken my|performance to the next|level. I\'ve gained muscle,|endurance, and|confidence! "'],
  ['Harper Quinn','Homemaker','#b2e9ca','" I love how clean and|safe the facility is. The|yoga and Zumba|classes are perfect for|my routine — fun,|energizing, and|beginner-friendly. "']];
export const Testimonials = () => <section className="testimonials">
  <div className="head"><h2>Testimonial</h2><p>See what our customers have to say about their experience working with us.</p></div>
  <div className="qgrid">{quotes.map(([n, r, c, q], i) => <article key={n} style={{ backgroundColor: c }}>
    <img src={`/img/face${i}.webp`} alt={n} /><blockquote>{q.split('|').map(l => <span className="line" key={l}>{l} </span>)}</blockquote>
    <div className="stars">★★★★★</div><h3>{n}</h3><small>{r}</small></article>)}</div>
</section>;
export const Blog = () => <section id="blog" className="blog">
  <h2>BLOG</h2><a className="btn" href="#blog-posts">Read Our Blog →</a>
  <div id="blog-posts" className="big"><img src="/img/blog.webp" alt="" /><div>
    <p>Category. <small>GYM</small> | <small>22 Feb</small></p><h3>BEST FULL-BODY<br />HOME GYM MACHINES!</h3></div></div>
  <div className="mosaic">
    <article className="green"><h3>READY, SET, GO!<br />HOW TO START<br />RUNNING TO<br />STAY FIT</h3>
      <p>Walking Is Recognized As A Safe And Effective Mode Of<br /> Exercise When The Goal Is To Improve Fitness, Health, Or<br /> Both. Something As Simple As A Daily Brisk Walk Can Help<br /> Someone ...</p>
      {[1, 2].map(k => <a key={k} href="#blog-posts">HOW TO READ GOLF GREEN GRAIN LIKE A PRO<span>→</span></a>)}</article>
    <article className="blue"><h3>OVERCOMING LAZINESS IN<br />SPORTS</h3><img src="/img/runner.webp" alt="Woman running" /></article>
    <article className="yoga"><img src="/img/yoga.webp" alt="" /><h4>ATHLETIC TRAINING IS FTAN HARD STYLES OF<br /> TRAINING</h4></article>
    <article className="cats"><div>{['Medical Knowledge','Bodybuilding','Reggie Food','Sickness','Life Style','Diet','Diseases','Healthy Food'].map(c => <a key={c} href="#blog">{c}</a>)}</div>
      <a className="all" href="#blog">View All Categories<span>→</span></a></article>
  </div>
</section>;
export function Footer() {
  const [sent, setSent] = useState(false);
  return <footer id="contact">
    <div className="brand"><b>FITBEGIN</b><p>Curated journeys, cinematic cars,<br /> concierge drivers—engineered for<br /> bold, confident explorers.</p>
      <div className="status"><small>LIVE FLEET STATUS</small><em>48 cities</em><strong>active now</strong></div>
      <div className="social">{[['IG','instagram'],['in','linkedin'],['Bē','behance']].map(([t, d]) => <a key={t} href={`https://www.${d}.${d === 'behance' ? 'net' : 'com'}`} target="_blank" rel="noreferrer">{t}</a>)}</div></div>
    {[['EXPLORE', ['Fleet Gallery','Signature Routes','Concierge','Sustainability']], ['COMPANY', ['About Us','Press & Awards','Privacy Policy','Term & Condition']]].map(([h, l]) =>
      <div className="col" key={h}><h4>{h}</h4>{l.map(x => <a key={x} href={x === 'About Us' ? '#about' : '#home'}>{x}</a>)}</div>)}
    <div className="news"><h4>SIGNAL ALERTS</h4><p>Drop your email for crew-only dropoffs,<br /> prototype reveals, and midnight road<br /> calls.</p>
      <form onSubmit={e => { e.preventDefault(); setSent(true); e.target.reset(); }}><input type="email" required placeholder="you@email.com" aria-label="Email" /><button>Notify</button></form>
      <small aria-live="polite">{sent ? 'Thanks! (Demo form: nothing is sent.)' : 'No spam. Just bespoke invites and route whispers.'}</small></div>
    <div className="legal"><span>© 2026 FitBegin. Crafted for motion over stasis.</span><span>Need a bespoke route? <a href="#contact">Request a curator call</a></span></div>
  </footer>;
}
