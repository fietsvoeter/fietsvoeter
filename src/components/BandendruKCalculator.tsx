'use client'
import { useState } from 'react'

// Bovengrens in psi per bandbreedte. 25-32 mm: maximum van Continental voor de GP5000 S TR op een velg met haak;
// 23 mm: eigen voorzichtige grens (8 bar). Nooit verhogen zonder bron van de fabrikant.
const MAX_PSI: Record<number, number> = { 23: 116, 25: 109, 26: 101, 28: 94, 30: 73, 32: 73 }
const HOOKLESS_MAX = 73

// Startwaarde bij 52% van het totaalgewicht op het achterwiel (verdeling die Silca voor racefietsen gebruikt).
// Afgesteld zodat 83 kg totaal op 28 mm uitkomt rond 5,3 bar achter. Eigen startwaarde met binnenband, geen formule van een merk.
const MIN_PSI: Record<number, number> = { 23: 80, 25: 65, 26: 61, 28: 52, 30: 46, 32: 41 }

function berekenDruk(params: {
  gewicht: number
  fietsGewicht: number
  breedte: number
  tubeless: boolean
  ondergrond: 'glad' | 'normaal' | 'ruw' | 'kasseien'
}) {
  const { gewicht, fietsGewicht, breedte, tubeless, ondergrond } = params
  const totaal = gewicht + fietsGewicht
  const breedteFactor = Math.pow(breedte / 28, 1.7)
  const correctie = { glad: 1.04, normaal: 1.0, ruw: 0.93, kasseien: 0.86 }[ondergrond]

  let psiVoor = ((1.78 * totaal * 0.48) / breedteFactor) * correctie
  let psiAchter = ((1.78 * totaal * 0.52) / breedteFactor) * correctie

  // Tubeless: 5 psi (ongeveer 0,3 bar) lager
  if (tubeless) {
    psiVoor -= 5
    psiAchter -= 5
  }

  // Ondergrens tegen stootlekken
  const min = MIN_PSI[breedte] ?? 52
  psiVoor = Math.max(psiVoor, min)
  psiAchter = Math.max(psiAchter, min)

  // Maximum veiligheidsgrens
  const max = MAX_PSI[breedte] ?? HOOKLESS_MAX
  const begrensd = psiVoor > max || psiAchter > max
  psiVoor = Math.min(psiVoor, max)
  psiAchter = Math.min(psiAchter, max)

  // Afronden op 1 psi
  return {
    voor: Math.round(psiVoor),
    achter: Math.round(psiAchter),
    voorBar: Math.round(psiVoor * 0.0689476 * 10) / 10,
    achterBar: Math.round(psiAchter * 0.0689476 * 10) / 10,
    max,
    begrensd,
  }
}

const BANDBREEDTES = [23, 25, 26, 28, 30, 32]
const ONDERGRONDEN = [
  { id: 'glad', label: 'Glad asfalt', desc: 'Nieuwe snelweg, velodroom' },
  { id: 'normaal', label: 'Normaal asfalt', desc: 'Standaard wegdek NL' },
  { id: 'ruw', label: 'Ruw asfalt', desc: 'Oud wegdek, fijne grind' },
  { id: 'kasseien', label: 'Kasseien / gravel', desc: 'Stad, onverharde wegen' },
] as const

export function BandendruKCalculator() {
  const [gewicht, setGewicht] = useState(75)
  const [fietsGewicht, setFietsGewicht] = useState(8)
  const [breedte, setBreedte] = useState(28)
  const [tubeless, setTubeless] = useState(false)
  const [ondergrond, setOndergrond] = useState<'glad' | 'normaal' | 'ruw' | 'kasseien'>('normaal')
  const [berekend, setBerekend] = useState(false)

  const resultaat = berekenDruk({ gewicht, fietsGewicht, breedte, tubeless, ondergrond })

  const drukKleur = (psi: number) => {
    if (psi < 75) return '#16a34a'
    if (psi < 95) return '#2563eb'
    if (psi < 110) return '#b45309'
    return '#dc2626'
  }

  return (
    <div className="not-prose my-8 rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
      {/* Header */}
      <div className="bg-gray-900 px-6 py-5">
        <h3 className="text-white font-bold text-xl mb-1">Bandendruk Calculator</h3>
        <p className="text-gray-300 text-sm">Bereken je startdruk in bar op basis van gewicht, band en ondergrond</p>
      </div>

      <div className="bg-white p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Links: Invoer */}
          <div className="space-y-5">

            {/* Rijdergewicht */}
            <div>
              <label htmlFor="rijdergewicht" className="block text-sm font-semibold text-gray-700 mb-2">
                Rijdergewicht: <span className="text-red-600 font-bold">{gewicht} kg</span>
              </label>
              <input id="rijdergewicht"
                type="range" min={50} max={120} step={1}
                value={gewicht}
                onChange={e => { setGewicht(+e.target.value); setBerekend(true) }}
                className="w-full accent-red-600 h-2 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>50 kg</span><span>120 kg</span>
              </div>
            </div>

            {/* Fietsgewicht */}
            <div>
              <label htmlFor="fietsgewicht" className="block text-sm font-semibold text-gray-700 mb-2">
                Fietsgewicht: <span className="text-red-600 font-bold">{fietsGewicht} kg</span>
              </label>
              <input id="fietsgewicht"
                type="range" min={6} max={15} step={0.5}
                value={fietsGewicht}
                onChange={e => { setFietsGewicht(+e.target.value); setBerekend(true) }}
                className="w-full accent-red-600 h-2 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>6 kg</span><span>15 kg</span>
              </div>
            </div>

            {/* Bandbreedte */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Bandbreedte</label>
              <div className="flex gap-2 flex-wrap">
                {BANDBREEDTES.map(b => (
                  <button
                    key={b}
                    onClick={() => { setBreedte(b); setBerekend(true) }}
                    className={`px-3 py-2 rounded-lg text-sm font-bold border-2 transition-colors ${
                      breedte === b
                        ? 'bg-red-600 border-red-600 text-white'
                        : 'border-gray-200 text-gray-600 hover:border-red-300'
                    }`}
                  >
                    {b}mm
                  </button>
                ))}
              </div>
            </div>

            {/* Tubeless toggle */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Systeem</label>
              <div className="flex gap-2">
                {[
                  { val: false, label: 'Binnenband', sub: 'Gewone band' },
                  { val: true, label: 'Tubeless', sub: 'Zonder binnenband' },
                ].map(opt => (
                  <button
                    key={String(opt.val)}
                    onClick={() => { setTubeless(opt.val); setBerekend(true) }}
                    className={`flex-1 py-2 px-3 rounded-lg border-2 text-left transition-colors ${
                      tubeless === opt.val
                        ? 'bg-red-600 border-red-600 text-white'
                        : 'border-gray-200 text-gray-600 hover:border-red-300'
                    }`}
                  >
                    <div className="font-bold text-sm">{opt.label}</div>
                    <div className={`text-xs ${tubeless === opt.val ? 'text-white' : 'text-gray-500'}`}>{opt.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Ondergrond */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Ondergrond</label>
              <div className="space-y-2">
                {ONDERGRONDEN.map(og => (
                  <button
                    key={og.id}
                    onClick={() => { setOndergrond(og.id); setBerekend(true) }}
                    className={`w-full py-2 px-3 rounded-lg border-2 text-left transition-colors flex justify-between items-center ${
                      ondergrond === og.id
                        ? 'bg-red-600 border-red-600 text-white'
                        : 'border-gray-200 text-gray-600 hover:border-red-300'
                    }`}
                  >
                    <span className="font-semibold text-sm">{og.label}</span>
                    <span className={`text-xs ${ondergrond === og.id ? 'text-white' : 'text-gray-500'}`}>{og.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Rechts: Resultaat */}
          <div className="flex flex-col justify-center">
            <div className="bg-gray-50 rounded-2xl p-6 text-center">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">Jouw startdruk</p>

              {/* Voorwiel */}
              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-1">Voorwiel (48% van het gewicht)</p>
                <div className="flex items-end justify-center gap-2">
                  <span
                    className="text-5xl font-black"
                    style={{ color: drukKleur(resultaat.voor) }}
                  >
                    {resultaat.voorBar.toFixed(1).replace('.', ',')}
                  </span>
                  <span className="text-gray-500 text-lg mb-1">bar</span>
                  <span className="text-gray-500 text-sm mb-1.5">/ {resultaat.voor} psi</span>
                </div>
              </div>

              <div className="border-t border-gray-200 my-4" />

              {/* Achterwiel */}
              <div className="mb-6">
                <p className="text-xs text-gray-500 mb-1">Achterwiel (52% van het gewicht)</p>
                <div className="flex items-end justify-center gap-2">
                  <span
                    className="text-5xl font-black"
                    style={{ color: drukKleur(resultaat.achter) }}
                  >
                    {resultaat.achterBar.toFixed(1).replace('.', ',')}
                  </span>
                  <span className="text-gray-500 text-lg mb-1">bar</span>
                  <span className="text-gray-500 text-sm mb-1.5">/ {resultaat.achter} psi</span>
                </div>
              </div>

              {/* Samenvatting */}
              <div className="bg-white rounded-xl p-3 text-left space-y-1 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Totaalgewicht:</span>
                  <span className="font-semibold">{gewicht + fietsGewicht} kg</span>
                </div>
                <div className="flex justify-between">
                  <span>Band:</span>
                  <span className="font-semibold">{breedte}mm {tubeless ? 'tubeless' : 'met binnenband'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Ondergrond:</span>
                  <span className="font-semibold">{ONDERGRONDEN.find(o => o.id === ondergrond)?.label}</span>
                </div>
              </div>

              {tubeless && (
                <p className="text-xs text-green-600 font-medium mt-3">
                  ✓ Tubeless: 0,3 bar lager gerekend
                </p>
              )}

              {resultaat.begrensd && (
                <p role="status" className="text-sm text-gray-900 font-medium mt-3">
                  Begrensd op {(resultaat.max * 0.0689476).toFixed(1).replace('.', ',')} bar, het maximum voor {breedte} mm. Kies liever een bredere band.
                </p>
              )}
              <p className="text-sm text-gray-700 mt-3">
                Velg zonder haak (hookless)? Ga nooit boven 5 bar. Het maximum op je band en velg gaat altijd voor.
              </p>

              <p className="text-xs text-gray-500 mt-3">
                Dit is een startpunt. Pas aan met stappen van 0,2 bar.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
