import { useEffect, useState } from 'react'

function App() {
  const [personelData, setPersonelData] = useState([])
  const [query, setQuery] = useState('')

  useEffect(() => {
    fetch('/personel.json')
      .then((res) => res.json())
      .then((data) => setPersonelData(data))
      .catch((err) => console.error('personel.json yüklenemedi:', err))
  }, [])

  const normalized = (text) =>
    text
      .toLocaleLowerCase('tr-TR')
      .replace(/İ/g, 'i')
      .replace(/I/g, 'ı')

  const filteredResults = () => {
    const trimmed = query.trim()
    if (trimmed.length < 3) return []

    const q = normalized(trimmed)

    const matches = []

    personelData.forEach((bolum) => {
      bolum.akademik_kadro.forEach((kisi) => {
        const ilgi = normalized(kisi.ilgi_alani || '')
        const sektor = normalized(kisi.sektorel_isbirligi || '')

        if (ilgi.includes(q) || sektor.includes(q)) {
          matches.push({
            bolum: bolum.bolum,
            ...kisi,
          })
        }
      })
    })

    return matches
  }

  const results = filteredResults()

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-[#303030] dark:text-slate-100 py-10 px-4 flex items-start justify-center md:items-center">
      <div className="w-full max-w-5xl">
        <header className="mb-8 text-center">
          <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 dark:text-slate-50 mb-2">
            Gaziantep Üniversitesi Mühendislik Fakültesi Sektörel İşbirliği
          </h1>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-300">
            Akademik personelin ilgi alanları ve sektörel işbirliği konularına göre arama yapın.
          </p>
        </header>

        <section className="mb-8">
          <div className="bg-white dark:bg-[#2b2b2b] shadow-sm rounded-xl border border-slate-200 dark:border-[#3a3a3a] p-4 md:p-6">
            <label
              htmlFor="query"
              className="block text-sm font-medium text-slate-800 dark:text-slate-100 mb-2"
            >
              İlgi alanı veya sektörel işbirliği içeren kelimeyi yazın
              <span className="text-slate-400"> (en az 3 harf)</span>:
            </label>
            <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
              <input
                id="query"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Örn: enerji, kompozit, yapay zeka..."
                className="flex-1 rounded-lg border border-slate-300 dark:border-[#505050] bg-white dark:bg-[#262626] px-3 py-2 text-sm md:text-base text-slate-900 dark:text-slate-100 shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:focus:ring-slate-300 dark:focus:border-slate-300"
              />
            </div>

            {query.trim().length > 0 && query.trim().length < 3 && (
              <p className="mt-3 text-sm text-amber-800 dark:text-amber-100 bg-amber-50 dark:bg-amber-900/40 border border-amber-200 dark:border-amber-700 rounded-lg px-3 py-2">
                Lütfen en az <span className="font-semibold">3 karakter</span> girin.
              </p>
            )}

            {query.trim().length >= 3 && results.length === 0 && (
              <p className="mt-3 text-sm text-rose-700 dark:text-rose-100 bg-rose-50 dark:bg-rose-900/40 border border-rose-200 dark:border-rose-700 rounded-lg px-3 py-2">
                Eşleşen akademik personel bulunamadı.
              </p>
            )}
          </div>
        </section>

        {results.length > 0 && (
          <section>
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <h2 className="text-lg md:text-xl font-semibold text-slate-900 dark:text-slate-50">
                Eşleşen Akademik Personel
              </h2>
              <span className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
                Toplam <span className="font-semibold text-slate-800 dark:text-slate-100">{results.length}</span> kişi bulundu
              </span>
            </div>

            <div className="grid gap-4 md:gap-5 md:grid-cols-2">
              {results.map((kisi, index) => (
                <article
                  key={index}
                  className="kisi-card rounded-xl border border-slate-200 dark:border-[#3a3a3a] bg-white dark:bg-[#2b2b2b] p-4 md:p-5 shadow-sm hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-base md:text-lg font-semibold text-slate-900 dark:text-slate-50 mb-1">
                    {kisi.unvan} {kisi.ad_soyad}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 font-medium mb-3">
                    {kisi.bolum}
                  </p>

                  <dl className="space-y-1.5 text-xs md:text-sm text-slate-700 dark:text-slate-100">
                    <div className="flex gap-1.5">
                      <dt className="font-semibold text-slate-500 dark:text-slate-300 min-w-[72px]">Telefon:</dt>
                      <dd className="text-slate-800 dark:text-slate-50">{kisi.telefon}</dd>
                    </div>
                    <div className="flex gap-1.5">
                      <dt className="font-semibold text-slate-500 dark:text-slate-300 min-w-[72px]">E-posta:</dt>
                      <dd>
                        <a
                          href={`mailto:${kisi.e_posta}`}
                          className="text-blue-600 dark:text-sky-300 hover:underline break-all"
                        >
                          {kisi.e_posta}
                        </a>
                      </dd>
                    </div>
                    <div className="mt-1.5">
                      <dt className="font-semibold text-slate-600 dark:text-slate-300 mb-0.5">İlgi alanı:</dt>
                      <dd className="text-slate-800 dark:text-slate-50 text-xs md:text-sm leading-snug">
                        {kisi.ilgi_alani}
                      </dd>
                    </div>
                    <div className="mt-1.5">
                      <dt className="font-semibold text-slate-600 dark:text-slate-300 mb-0.5">Sektörel işbirliği:</dt>
                      <dd className="text-slate-800 dark:text-slate-50 text-xs md:text-sm leading-snug">
                        {kisi.sektorel_isbirligi}
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

export default App
