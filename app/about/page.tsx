export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-xs uppercase tracking-widest text-gray-400 mb-6">OUR STORY</p>
        <h1 className="text-5xl font-bold mb-12">About Cloth Hub RW</h1>

        <div className="space-y-8 text-gray-300 leading-relaxed">
          <p>
            Cloth Hub RW is Kigali&apos;s premier destination for luxury streetwear and archive fashion. Founded in 2024, we curate the finest selection of high-end street clothing, from iconic brands to rare finds.
          </p>

          <p>
            Our mission is to bring authentic, curated fashion to Rwanda. Every piece in our collection is carefully selected to ensure quality, authenticity, and style that speaks to the modern individual.
          </p>

          <p>
            Located in the heart of Kigali at chiq 2nd floor Ave, Downtown, we offer a unique shopping experience where customers can discover exclusive pieces and timeless classics. From Chrome Hearts to Bape, we stock the brands that matter.
          </p>

          <p>
            We believe in building community through fashion. Our space isn&apos;t just a store—it&apos;s a cultural hub where style enthusiasts gather to share their passion for premium clothing.
          </p>
        </div>

        {/* Store Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16 pt-16 border-t border-gray-900">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-lime-500">VISIT US</h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Location</p>
                <p>chiq 2nd floor Ave, Downtown, Kigali, Rwanda</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Hours</p>
                <p>Mon–Sat · 7:00 – 21:00</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Contact</p>
                <p>+250 781 642 126</p>
                <p>clothhubrw@gmail.com</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-lime-500">Payment Methods</h3>
            <div className="space-y-3">
              <p className="flex items-center gap-2">
                <span className="w-2 h-2 bg-lime-500 rounded-full"></span>
                MTN MoMo
              </p>
              <p className="flex items-center gap-2">
                <span className="w-2 h-2 bg-lime-500 rounded-full"></span>
                Airtel Money
              </p>
              <p className="flex items-center gap-2">
                <span className="w-2 h-2 bg-lime-500 rounded-full"></span>
                PayPal
              </p>
              <p className="flex items-center gap-2">
                <span className="w-2 h-2 bg-lime-500 rounded-full"></span>
                Visa & Mastercard
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
