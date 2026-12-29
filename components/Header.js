'use client';
import { useState } from 'react';
const links = [['Home','home'],['About','about'],['Blog','blog'],['Services','services'],['Trainers','trainers']];
export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  return <header>
    <a className="logo" href="#home">FITBEGIN</a>
    <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
    <nav className={open ? 'open' : ''}>{links.map(([t, id]) =>
      <a key={id} href={'#' + id} className={active === id ? 'on' : ''} onClick={() => { setActive(id); setOpen(false); }}>{t}</a>)}</nav>
    <a className="call" href="#contact">BESPOKE CALL</a>
  </header>;
}
