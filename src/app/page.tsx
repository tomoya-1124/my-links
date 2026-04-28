export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-10">
      <div className="mx-auto max-w-xl">

        {/* Header */}
        <header className="mb-10">
          <p className="text-sm text-zinc-500">SE / Fashion / Culture</p>
          <h1 className="mt-2 text-4xl font-bold tracking-wide">
            ABE LINKS
          </h1>
          <p className="mt-4 text-zinc-400 leading-relaxed">
            都市の夜みたいな黒をベースにした活動リンク集
          </p>
        </header>

        {/* Instagram */}
        <section>
          <h2 className="mb-4 text-lg font-semibold text-zinc-300">
            Instagram Accounts
          </h2>

          <div className="space-y-3">

            <a
              href="https://www.instagram.com/r_of_the_moon?igsh=MWxnMGhmZW1zcnl1MQ%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border border-zinc-800 p-4 hover:bg-zinc-900"
            >
              <p className="font-semibold">@r_of_the_moon</p>
              <p className="text-sm text-zinc-500">名刺垢 / 比較的オフィシャル</p>
            </a>

            <a
              href="https://www.instagram.com/no_m_sic_no_life?igsh=MWIwZWtrMjYxdmZ5NA%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border border-zinc-800 p-4 hover:bg-zinc-900"
            >
              <p className="font-semibold">@no_m_sic_no_life</p>
              <p className="text-sm text-zinc-500">世界観垢 / 夜・黒・空気感</p>
            </a>

            <a
              href="https://www.instagram.com/midnight_tyo?igsh=MXM5MTc1M253c2swOA%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border border-zinc-800 p-4 hover:bg-zinc-900"
            >
              <p className="font-semibold">@midnight_tyo</p>
              <p className="text-sm text-zinc-500">表現垢 / メイン表現活動</p>
            </a>

            <a
              href="https://www.instagram.com/zm__0604?igsh=aG12dGtsbzIzdzRv&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border border-zinc-800 p-4 hover:bg-zinc-900"
            >
              <p className="font-semibold">@zm__0604</p>
              <p className="text-sm text-zinc-500">カルチャー垢 / 音楽・感性</p>
            </a>

            <a
              href="https://www.instagram.com/just_a_fashion_nerd?igsh=MWMwMmowZXY0ODd5Mw%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border border-zinc-800 p-4 hover:bg-zinc-900"
            >
              <p className="font-semibold">@just_a_fashion_nerd</p>
              <p className="text-sm text-zinc-500">服装投稿垢 / Daily Outfit</p>
            </a>

          </div>
        </section>

      </div>
    </main>
  );
}
