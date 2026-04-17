export default function Marquee() {
  const items = [
    '★ РЕЙТИНГ 4.9',
    'БЕЗ ВЫХОДНЫХ',
    'WI-FI БЕСПЛАТНО',
    'ВЫЕЗД НА ДОМ',
    '3 МАСТЕРА',
    'ЛЮБОЙ ВИД ОПЛАТЫ',
    'УСИНСК',
    'УЛ. СТРОИТЕЛЕЙ 2',
  ]

  const doubled = [...items, ...items]

  return (
    <div className="bg-accent overflow-hidden py-3">
      <div className="marquee-inner whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="font-heading text-white font-semibold text-sm tracking-widest mx-8">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
