import Link from "next/link";

export function Footer() {
  return (
    <footer id="contact" className="bg-ink text-white/80 mt-[60px]">
      <div className="max-w-site mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-9">
        <div>
          <h4 className="text-white font-serif text-[1.05rem] mb-3.5">
            Botanica Flowers
          </h4>
          <p className="text-sm text-white/70 leading-8">
            ყვავილების მაღაზია თბილისში.
            <br />
            ახალი ყვავილები ყოველ დილას.
          </p>
        </div>
        <div>
          <h4 className="text-white font-serif text-[1.05rem] mb-3.5">
            ნავიგაცია
          </h4>
          <div className="flex flex-col gap-0 text-sm text-white/70">
            <Link href="/#catalog" className="leading-8 hover:text-rose">
              მზა თაიგულები
            </Link>
            <Link href="/builder" className="leading-8 hover:text-rose">
              ააწყვე შენით
            </Link>
            <Link href="/#how" className="leading-8 hover:text-rose">
              როგორ მუშაობს
            </Link>
          </div>
        </div>
        <div>
          <h4 className="text-white font-serif text-[1.05rem] mb-3.5">
            კონტაქტი
          </h4>
          <p className="text-sm text-white/70 leading-8">
            📍 თბილისი
            <br />
            📞 +995 555 123 456
            <br />
            🕘 ყოველდღე 09:00 – 21:00
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 text-center py-4 text-[0.8rem] text-white/50">
        © {new Date().getFullYear()} Botanica Flowers · ყველა უფლება დაცულია
      </div>
    </footer>
  );
}
