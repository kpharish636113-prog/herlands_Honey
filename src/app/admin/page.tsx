"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function AdminPage() {
  const { t } = useLanguage();
  return (
    <main className="container" style={{padding:"70px 24px 110px"}}>
      <span className="eyebrow">{t("Role-protected area")}</span>
      <h1 style={{fontFamily:"var(--font-serif)",fontSize:64}}>{t("Store dashboard")}</h1>
      <div className="process-grid" style={{marginTop:40}}>
        {["Sales overview","Products","Inventory","Orders","Customers","Coupons","Reviews","Homepage"].map((title,i)=>(
          <div className="process-item" key={title}><span>0{i+1}</span><h3>{t(title)}</h3><p>{t("Admin management module ready for authenticated Prisma-backed CRUD.")}</p></div>
        ))}
      </div>
    </main>
  );
}
