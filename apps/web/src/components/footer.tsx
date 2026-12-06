import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white py-10 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 md:grid-cols-4">
        <div>
          <div className="text-lg font-bold">Yayasan Cahaya Addaroin</div>
          <p className="mt-2 text-sm text-zinc-500">Menebar Cahaya, Merajut Kebaikan.</p>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold">Program</div>
          <ul className="space-y-2 text-sm text-zinc-500">
            <li><Link href="/program">Sosial</Link></li>
            <li><Link href="/pendidikan">TPA &amp; Pendidikan</Link></li>
            <li><Link href="/pengajian">Pengajian Rutin</Link></li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold">Layanan</div>
          <ul className="space-y-2 text-sm text-zinc-500">
            <li><Link href="/donasi">Donasi</Link></li>
            <li><Link href="/santunan">Daftar Penerima Santunan</Link></li>
            <li><Link href="/pendidikan/pendaftaran">Pendaftaran Murid Baru</Link></li>
            <li><Link href="/pengajian/daftar">Daftar Jamaah</Link></li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold">Kontak</div>
          <ul className="space-y-2 text-sm text-zinc-500">
            <li>info@cahayaaddaroin.or.id</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-zinc-200 px-4 pt-6 text-center text-sm text-zinc-500 dark:border-zinc-800">
        © {new Date().getFullYear()} Yayasan Cahaya Addaroin
      </div>
    </footer>
  );
}
