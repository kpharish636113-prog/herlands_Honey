"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function NotFound(){const {t}=useLanguage();return <main className="empty-state"><span className="eyebrow">404</span><h1 style={{fontFamily:"var(--font-serif)",fontSize:64}}>{t("This path is not in the grove")}</h1><Link href="/" className="button dark">{t("Return home")}</Link></main>}
