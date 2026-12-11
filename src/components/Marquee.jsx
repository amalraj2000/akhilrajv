
const words = ['SAP MM', 'ERP Nest Frape', 'Power BI', 'Advanced Excel', 'Pivot Tables', 'INDEX-MATCH', 'GRN Processing', 'Cycle Counting', 'Stock Reconciliation', 'MIS Reporting']

export default function Marquee() {
  const row = [...words, ...words]
  return (
    <div className="marquee overflow-hidden border-b border-night/10 bg-night py-5 text-snow" aria-hidden="true">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-3xl md:text-4xl">
        {row.map((w, i) => <span key={i} className="flex items-center gap-10">{w}<span className="text-moss-light">✦</span></span>)}
      </div>
    </div>
  )
}
