"use client"
import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import {
  Building2,
  Phone,
  Download,
  MapPin,
  Shield,
  Star,
  ArrowRight,
  CheckCircle2,
} from "lucide-react"

const stats = [
  { value: "100+", label: "Happy Families" },
  { value: "10+", label: "Projects Delivered" },
  { value: "5+", label: "Years Experience" },
  { value: "24/7", label: "Security" },
]

const projects = [
  {
    title: "Luxury Apartments",
    location: "Lucknow Prime Zone",
    image: "/regnara-hero-apartments.jpg",
  },
  {
    title: "Township Development",
    location: "Lucknow Expansion Belt",
    image: "/regnara-township.jpg",
  },
  {
    title: "Commercial Spaces",
    location: "High Footfall Corridor",
    image: "/regnara-commercial.jpg",
  },
]

const amenities = [
  "Temple",
  "Clubhouse",
  "Gymnasium",
  "Kids Play Area",
  "24x7 Security",
  "Landscaped Gardens",
  "Power Backup",
  "Parking",
]

export default function Home() {
  const [showPopup, setShowPopup] = useState(false)

useEffect(() => {
  const timer = setTimeout(() => {
    setShowPopup(true)
  }, 5000)

  return () => clearTimeout(timer)
}, [])
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      {/* Lead Popup */}
{showPopup && (
  <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center px-4">
    <div className="bg-white rounded-3xl p-8 w-full max-w-md relative shadow-2xl">

      <button
        onClick={() => setShowPopup(false)}
        className="absolute top-4 right-4 text-xl font-bold"
      >
        ×
      </button>

      <h2 className="text-3xl font-bold text-[#081726] mb-3">
        Book Free Site Visit
      </h2>

      <p className="text-gray-500 mb-6">
        Pre-launch pricing ending soon Only 30 units available Schedule your visit today!
      </p>

      <div className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border rounded-xl px-4 py-3"
        />

        <input
          type="tel"
          placeholder="Phone Number"
          className="w-full border rounded-xl px-4 py-3"
        />

        <select className="w-full border rounded-xl px-4 py-3">
          <option>Interested In</option>
          <option>2 BHK</option>
          <option>3 BHK</option>
          <option>4 BHK</option>
        </select>

        <button className="w-full bg-[#c9a44a] text-[#081726] py-3 rounded-xl font-bold">
          Submit Inquiry
        </button>
      </div>
    </div>
  </div>
)}

      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-24">
        <div className="absolute inset-0">
          <Image
            src="/regnara-hero-apartments.jpg"
            alt="Luxury Apartments"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081726]/95 via-[#081726]/75 to-[#081726]/40" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl">

            <p className="text-[#c9a44a] text-sm uppercase tracking-[0.35em] font-semibold mb-4">
              Regnara Realty Developers Pvt. Ltd.
            </p>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-6">
              Where Luxury <br /> Meets Trust
            </h1>

            <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl mb-8">
              Premium lifestyle apartments with Temple, Clubhouse,
              modern amenities and elegant living spaces in Lucknow’s
              fastest growing destination.
            </p>

            <div className="mb-8">
              <span className="bg-[#c9a44a] text-[#081726] px-5 py-2 rounded-full text-sm font-bold">
                Limited Pre-Launch Pricing Ending Soon
              </span>
            </div>

            <div className="flex flex-wrap gap-4 mb-14">
              <Button className="bg-[#c9a44a] hover:bg-[#b8943d] text-[#081726] rounded-full px-8 py-6 font-bold">
                <Link href="/contact">Book Site Visit</Link>
              </Button>

              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-[#081726] rounded-full px-8 py-6 bg-transparent"
              >
                <Link href="/brochure.pdf">Download Brochure</Link>
              </Button>

              <Button
                variant="outline"
                className="border-[#c9a44a] text-[#c9a44a] hover:bg-[#c9a44a] hover:text-[#081726] rounded-full px-8 py-6 bg-transparent"
              >
                <Link href="tel:+916394996960">Call Now</Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="bg-white/10 border border-white/10 backdrop-blur-md rounded-2xl p-5"
                >
                  <p className="text-3xl font-bold text-[#c9a44a]">
                    {item.value}
                  </p>
                  <p className="text-sm text-white/70 mt-1">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="bg-[#c9a44a] py-4">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap justify-center gap-8 text-[#081726] text-sm font-semibold uppercase">
            <span>Luxury Living</span>
            <span>Trusted Brand</span>
            <span>Timely Delivery</span>
            <span>Modern Amenities</span>
            <span>Prime Location</span>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">

            <div className="relative h-[520px] rounded-3xl overflow-hidden">
              <Image
                src="/regnara-about-team.jpg"
                alt="About Regnara"
                fill
                className="object-cover"
              />
            </div>

            <div>
              <p className="text-[#c9a44a] uppercase tracking-[0.3em] text-sm font-semibold mb-3">
                About Regnara
              </p>

              <h2 className="text-4xl lg:text-5xl font-bold text-[#081726] leading-tight mb-6">
                Strong Foundations, Brighter Futures
              </h2>

              <p className="text-gray-600 leading-relaxed mb-6">
                Regnara Realty Developers Pvt. Ltd. is committed to creating
                premium residential and commercial spaces built on trust,
                transparency and modern construction excellence.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {[
                  "Premium Construction Quality",
                  "Transparent Pricing",
                  "Timely Delivery",
                  "Customer First Approach",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#c9a44a]" />
                    <span className="text-[#081726] font-medium text-sm">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <Button className="bg-[#081726] hover:bg-[#081726]/90 text-white rounded-full px-8">
                <Link href="/about">Know More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="py-24 bg-[#081726]">
        <div className="container mx-auto px-4 lg:px-8">

          <div className="text-center mb-14">
            <p className="text-[#c9a44a] uppercase tracking-[0.3em] text-sm font-semibold mb-3">
              Our Portfolio
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              Landmark Projects
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl overflow-hidden bg-white group"
              >
                <div className="relative h-72">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-[#081726] mb-2">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 flex items-center gap-2 text-sm mb-5">
                    <MapPin className="w-4 h-4" />
                    {item.location}
                  </p>

                  <Button className="bg-[#c9a44a] hover:bg-[#b8943d] text-[#081726] rounded-full">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
            {/* AMENITIES */}
      <section className="py-24 bg-[#faf8f3]">
        <div className="container mx-auto px-4 lg:px-8">

          <div className="text-center mb-14">
            <p className="text-[#c9a44a] uppercase tracking-[0.3em] text-sm font-semibold mb-3">
              Lifestyle Amenities
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold text-[#081726]">
              Everything You Need
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {amenities.map((item) => (
              <div
                key={item}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-center"
              >
                <Building2 className="w-8 h-8 text-[#c9a44a] mx-auto mb-4" />
                <p className="font-semibold text-[#081726]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FLOOR PLANS */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">

          <div className="text-center mb-14">
            <p className="text-[#c9a44a] uppercase tracking-[0.3em] text-sm font-semibold mb-3">
              Unit Plans
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold text-[#081726]">
              Designed For Every Family
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              {
                title: "2 BHK",
                desc: "Smart layouts for modern families.",
              },
              {
                title: "3 BHK",
                desc: "Spacious luxury living with comfort.",
              },
              {
                title: "4 BHK",
                desc: "Elite residences with premium elegance.",
              },
            ].map((plan) => (
              <div
                key={plan.title}
                className="rounded-3xl border border-gray-100 p-8 shadow-sm"
              >
                <h3 className="text-3xl font-bold text-[#081726] mb-3">
                  {plan.title}
                </h3>

                <p className="text-gray-600 mb-6">{plan.desc}</p>

                <Button className="bg-[#081726] text-white rounded-full">
                  Request Layout
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="py-24 bg-[#081726]">
        <div className="container mx-auto px-4 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-14 items-center">

            <div>
              <p className="text-[#c9a44a] uppercase tracking-[0.3em] text-sm font-semibold mb-3">
                Why Investors Trust Us
              </p>

              <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
                Safe Investment. Premium Returns.
              </h2>

              <p className="text-white/70 leading-relaxed mb-8">
                Strategic locations, transparent process, timely delivery
                and premium planning make Regnara Realty a preferred
                choice for homebuyers and investors.
              </p>

              <div className="space-y-5">
                {[
                  "Prime growth locations",
                  "Transparent documentation",
                  "High appreciation potential",
                  "Customer-first support",
                ].map((item) => (
                  <div key={item} className="flex gap-3 items-center">
                    <Shield className="w-5 h-5 text-[#c9a44a]" />
                    <span className="text-white">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-[520px] rounded-3xl overflow-hidden">
              <Image
                src="/regnara-apartment-interior.jpg"
                alt="Luxury Interior"
                fill
                className="object-cover"
              />
            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">

          <div className="text-center mb-14">
            <p className="text-[#c9a44a] uppercase tracking-[0.3em] text-sm font-semibold mb-3">
              Testimonials
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold text-[#081726]">
              What Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              "Excellent team and transparent process. Strong future value.",
              "Premium project planning and timely updates impressed me.",
              "Best decision to invest with Regnara Realty.",
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-3xl border border-gray-100 p-8 shadow-sm"
              >
                <div className="flex gap-1 mb-5">
                  {[1, 2, 3, 4, 5].map((x) => (
                    <Star
                      key={x}
                      className="w-4 h-4 fill-[#c9a44a] text-[#c9a44a]"
                    />
                  ))}
                </div>

                <p className="text-gray-600 leading-relaxed mb-5">
                  {item}
                </p>

                <p className="font-semibold text-[#081726]">
                  Happy Client
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 bg-[#c9a44a]">
        <div className="container mx-auto px-4 lg:px-8 text-center">

          <h2 className="text-4xl lg:text-5xl font-bold text-[#081726] mb-5">
            Ready To Own Your Dream Home?
          </h2>

          <p className="text-[#081726]/80 max-w-2xl mx-auto mb-10">
            Schedule a free site visit today and unlock pre-launch
            pricing before inventory gets sold out.
          </p>

          <div className="flex flex-wrap justify-center gap-4">

            <Button className="bg-[#081726] hover:bg-[#081726]/90 text-white rounded-full px-8 py-6">
              <Link href="/contact">Book Site Visit</Link>
            </Button>

            <Button
              variant="outline"
              className="border-[#081726] text-[#081726] hover:bg-[#081726] hover:text-white rounded-full px-8 py-6 bg-transparent"
            >
              <Link href="tel:+916394996960">Call Now</Link>
            </Button>

          </div>
        </div>
      </section>
{/* Floating Buttons */}
<div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">

  <Link
    href="https://wa.me/916394996960"
    target="_blank"
    className="bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-full shadow-xl font-semibold text-sm"
  >
    WhatsApp
  </Link>

  <Link
    href="tel:+916394996960"
    className="bg-[#081726] hover:bg-[#10263d] text-white px-5 py-3 rounded-full shadow-xl font-semibold text-sm"
  >
    Call Now
  </Link>

</div>
{/* Location Section */}
<section className="py-24 bg-white">
  <div className="container mx-auto px-4 lg:px-8">

    <div className="text-center mb-12">
      <p className="text-[#c9a44a] uppercase tracking-[0.3em] text-sm font-semibold mb-3">
        Prime Location
      </p>

      <h2 className="text-4xl font-bold text-[#081726] mb-4">
        Visit Our Project Location
      </h2>

      <p className="text-gray-500">
        Excellent connectivity with schools, markets and highways.
      </p>
    </div>

    <div className="rounded-3xl overflow-hidden shadow-xl">
      <iframe
        src="https://www.google.com/maps?q=Lucknow&output=embed"
        width="100%"
        height="450"
        loading="lazy"
      ></iframe>
    </div>

  </div>
</section>
{/* Mobile Sticky CTA */}
<div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t shadow-2xl flex">

  <Link
    href="tel:+916394996960"
    className="w-1/2 text-center py-4 font-bold text-white bg-[#081726]"
  >
    Call Now
  </Link>

  <Link
    href="https://wa.me/916394996960"
    target="_blank"
    className="w-1/2 text-center py-4 font-bold text-[#081726] bg-[#c9a44a]"
  >
    WhatsApp
  </Link>

</div>
{/* Mobile Bottom CTA */}
<div className="fixed bottom-0 left-0 right-0 z-50 md:hidden flex shadow-2xl">

  <Link
    href="tel:+916394996960"
    className="w-1/2 bg-[#081726] text-white text-center py-4 font-bold"
  >
    Call Now
  </Link>

  <Link
    href="https://wa.me/916394996960"
    target="_blank"
    className="w-1/2 bg-[#c9a44a] text-[#081726] text-center py-4 font-bold"
  >
    WhatsApp
  </Link>

</div>
<button
  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
  className="fixed bottom-24 left-6 z-50 bg-[#081726] text-white px-4 py-3 rounded-full shadow-xl"
>
  ↑
</button>
      <Footer />
      {/* Floating WhatsApp */}
<a
  href="https://wa.me/916394996960"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-full shadow-2xl font-semibold"
>
  WhatsApp
</a>

{/* Floating Call */}
<a
  href="tel:+916394996960"
  className="fixed bottom-20 right-6 z-50 bg-[#081726] hover:bg-[#10263d] text-white px-5 py-3 rounded-full shadow-2xl font-semibold"
>
  Call Now
</a>
    </div>
  )
}