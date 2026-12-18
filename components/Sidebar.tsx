import Link from "next/link";
import { Suspense } from "react";
import { IconSchool } from "@tabler/icons-react";
import { NavMenu } from "./NavMenu";

export function Sidebar() {
  return <aside className="sidebar">
    <Link className="brand" href="/"><span className="brand-mark">a</span><span><strong>бюджет родини</strong><small>сімейні фінанси</small></span></Link>
    {/* NavMenu читає ?month= з адреси, тому під час статичної збірки чекає браузера. */}
    <Suspense fallback={<nav className="side-nav" aria-label="Основна навігація" />}><NavMenu /></Suspense>
    <div className="sidebar-note"><span className="note-icon"><IconSchool size={34} stroke={1.8} /></span><strong>Мапа сімейних фінансів</strong><p>Плануйте витрати разом, контролюйте бюджет і відкладайте на спільні цілі.</p></div>
    <div className="privacy-note"><i /> Дані залишаються лише<br />у цьому браузері</div>
  </aside>;
}
