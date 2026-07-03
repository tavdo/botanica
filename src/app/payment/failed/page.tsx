import Link from "next/link";
import { XCircle } from "lucide-react";

export default function PaymentFailedPage() {
  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center">
      <XCircle className="w-16 h-16 text-dusty-rose mx-auto mb-6" />
      <h1 className="text-2xl font-medium text-charcoal mb-2">
        გადახდა ვერ მოხერხდა
      </h1>
      <p className="text-charcoal/60 mb-8">
        გადახდის პროცესი შეწყდა. გთხოვთ, სცადოთ თავიდან.
      </p>
      <Link
        href="/checkout"
        className="inline-block px-6 py-3 bg-sage text-white rounded-xl hover:bg-sage-dark transition-colors"
      >
        თავიდან ცდა
      </Link>
    </div>
  );
}
