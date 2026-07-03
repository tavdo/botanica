import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-sage-dark text-cream mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif text-xl mb-3">Botanica Flowers</h3>
            <p className="text-cream/70 text-sm leading-relaxed">
              თბილისი-ში ყვავილების მიწოდება. თითოეული ბუკეტი ხელით არის
              შეკრებული სიყვარულით.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-3">მენიუ</h4>
            <ul className="space-y-2 text-sm text-cream/70">
              <li>
                <Link href="/" className="hover:text-cream transition-colors">
                  ბუკეტები
                </Link>
              </li>
              <li>
                <Link
                  href="/builder"
                  className="hover:text-cream transition-colors"
                >
                  შექმენი ბუკეტი
                </Link>
              </li>
              <li>
                <Link
                  href="/cart"
                  className="hover:text-cream transition-colors"
                >
                  კალათა
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-3">კონტაქტი</h4>
            <ul className="space-y-2 text-sm text-cream/70">
              <li>📍 თბილისი, საქართველო</li>
              <li>📞 +995 555 123 456</li>
              <li>✉️ info@botanica.ge</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-cream/20 mt-8 pt-8 text-center text-sm text-cream/50">
          © {new Date().getFullYear()} Botanica Flowers. ყველა უფლება დაცულია.
        </div>
      </div>
    </footer>
  );
}
