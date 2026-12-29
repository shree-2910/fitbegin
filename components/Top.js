const Head = ({ title, text }) => <div className="head"><h2>{title}</h2><p>{text}</p></div>;
export const Hero = () => <section id="home" className="hero">
  <p className="kicker">UNLEASH YOUR POTENTIAL</p>
  <h1>Once you start<br /><span>EXERCISING</span><br />Never Stop</h1>
  <p className="lead">As soon as you start using our advanced training<br /> methodologies, you will see how effective and<br /> transformative they are. Start your journey to a<br /> healthier you today.</p>
  <div className="stats"><p><b>500+</b>MEMBERS</p><p><b>50+</b>TRAINERS</p></div>
</section>;
const facilities = [
  ['1 - 1 Trainer','Personalized training tailored to|your goals, with full attention|from a certified expert to|maximize results.'],
  ['Nutrition Plan','Get a diet plan that adapts to|your lifestyle, food preferences,|medical conditions, and fitness|targets.'],
  ['Exclusive Instruments','Fully equipped with the latest|smart technology to deliver|precise, high-quality output and|results.'],
  ['Shower Facility','Clean, private, and fully equipped|showers with hot water and|premium amenities for your|comfort.'],
  ['Personal Locker','Keep your belongings safe and|accessible with our secure|personal lockers featuring smart|lock access.'],
  ['Fitness Community','A motivating global fitness|community with expert trainers,|group workouts, and modern|facilities.']];
const Lines = ({ t }) => t.split('|').map(l => <span className="line" key={l}>{l} </span>);
export const Facilities = () => <section className="facilities">
  <p className="why">WHY CHOOSE US</p><h2>Top Facilities</h2>
  <p className="sub">Discover a wide range of premium amenities designed to enhance your workout<br /> experience and support your fitness goals perfectly.</p>
  <div className="fgrid">{facilities.map(([h, t], i) => <article key={h}>
    <img className="icon" src={`/img/icon${i}.webp`} alt="" /><h3>{h}</h3><p><Lines t={t} /></p>
    <img className="mark" src={`/img/mark${i}.webp`} alt="" /></article>)}</div>
</section>;
export const About = () => <section id="about" className="about"><div className="panel">
  <span className="tag">About Company</span><h2>We believe in doing the<br /> right thing</h2>
  <p>Foster a supportive and inclusive environment<br /> where our team can thrive. We believe in doing<br /> the right thing, always.</p>
  <div className="minis">{['Growth','Revenue'].map((t, i) =>
    <article key={t}><img src={`/img/mini${i}.webp`} alt="" /><h3>{t}</h3><p>Our mission’s to<br />drive grow &<br />improve<br />progress.</p></article>)}</div>
  <a className="btn" href="#services">Learn More →</a>
  <img src="/img/about.webp" alt="Group exercise class" />
</div></section>;
export const Services = () => <section id="services" className="services">
  <Head title="Services" text="Train smarter, eat better, and recover faster with our complete range of services." />
  <div className="sgrid">{[['Personal|Training','#e0f5b0'],['Assessments','#bad6e2'],['Group Fitness|Classes','#dab6f3'],['Nutrition|Coaching','#ffc0c0']].map(([t, c], i) =>
    <article key={t} style={{ background: c }}><img src={`/img/service${i}.webp`} alt="" /><h3><Lines t={t} /></h3>
      <a href="#trainers" aria-label={t.replace('|', ' ')}>↗</a></article>)}</div>
</section>;
export const Club = () => <section className="club"><div>
  <span className="tag">Premium Fitness Experience</span>
  <h2>Build your best<br />body at <em className="w">our</em><br /><em>fitness club</em></h2>
  <p>Discover a space designed to inspire your<br /> best self. From cutting-edge equipment to<br /> expert coaching, group classes, and recovery<br /> zones — we have everything you need to<br /> transform.</p>
  <a className="btn" href="#trainers">Explore Now →</a>
  <img src="/img/collage.webp" alt="Gym equipment and members. Modern Equipment, 24/7 Expert Support" />
</div></section>;
