import { PageTitle } from '@/components/PageTitle'
import { LINKS } from '@/data/links'
import '@/styles/pages/komunitas.css'

const PLATFORMS = [
  {
    name: 'Discord',
    handle: 'Server Warga Slowy',
    text: 'Tempat utama ngobrol, tanya jawab, dan berbagi progres belajar. Mulai dari sini.',
    href: LINKS.discord,
    hot: true,
  },
  {
    name: 'YouTube',
    handle: '@arfyslowy',
    text: 'Video tutorial dan sesi live belajar bareng.',
    href: LINKS.youtube,
  },
  {
    name: 'Instagram',
    handle: '@arfy.slowy',
    text: 'Kabar harian, cuplikan materi, dan pengumuman.',
    href: LINKS.instagram,
  },
  {
    name: 'Threads',
    handle: '@arfy.slowy',
    text: 'Obrolan singkat seputar ngoding dan ngoprek.',
    href: LINKS.threads,
  },
  {
    name: 'GitHub',
    handle: '/WargaSlowy',
    text: 'Kode sumber semua materi, terbuka untuk kontribusi.',
    href: LINKS.github,
  },
]

export default function KomunitasPage() {
  return (
    <>
      <PageTitle crumb="Komunitas" title="Cari" accent="warga.">
        Tidak ada pendaftaran. Kamu sudah jadi warga begitu mulai belajar dan ikut ngobrol. Tempat
        kumpul utamanya di Discord.
      </PageTitle>

      <section className="sec">
        <div className="wrap">
          <div className="hd">
            <h2>Tempat nongkrong</h2>
          </div>
          <div className="plat">
            {PLATFORMS.map((p) => (
              <a key={p.name} className={p.hot ? 'pl hot' : 'pl'} href={p.href}>
                <span className="k">{p.name}</span>
                <span className="h">{p.handle}</span>
                <p className={p.hot ? undefined : 'mu'}>{p.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="join sec">
        <div className="wrap">
          <div>
            <h2 className="big h2big">
              Cara jadi
              <br />
              <span className="g">warga</span>
            </h2>
          </div>
          <ol className="jl">
            <li>
              <div>
                <h3>Masuk Discord</h3>
                <p>
                  Gabung ke <a href={LINKS.discord}>server Discord Warga Slowy</a>, kenalan, dan
                  tanya apa saja di sana.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h3>Subscribe YouTube</h3>
                <p>
                  Nyalakan notifikasi di <a href={LINKS.youtube}>youtube.com/@arfyslowy</a> untuk
                  video baru dan jadwal live.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h3>Follow Instagram & Threads</h3>
                <p>
                  Ikuti <a href={LINKS.instagram}>@arfy.slowy</a> di Instagram dan{' '}
                  <a href={LINKS.threads}>Threads</a> supaya tidak ketinggalan info.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h3>Star repositori di GitHub</h3>
                <p>
                  Clone materi yang mau kamu pelajari dari{' '}
                  <a href={LINKS.github}>github.com/WargaSlowy</a>.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h3>Ikut live, bawa pertanyaan</h3>
                <p>
                  Tanya di chat livestream atau kolom komentar video. Tidak ada pertanyaan yang
                  terlalu dasar.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="live sec">
        <div className="wrap">
          <div>
            <div className="mono live-crumb">↘ Belajar bareng</div>
            <h2 className="big">
              Ketinggalan
              <br />
              live?
            </h2>
          </div>
          <div>
            <p className="live-text">
              Materi setiap sesi livestream dikumpulkan di repositori <code>belajar_bareng</code>{' '}
              dalam bentuk notebook. Buka, jalankan, dan susul dengan santai.
            </p>
            <a className="btn" href={`${LINKS.github}/belajar_bareng`}>
              Buka belajar_bareng ↗
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
