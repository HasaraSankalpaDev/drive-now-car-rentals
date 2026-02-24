"use client";

import VehicleCard from "./VehicleCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const VEHICLES = [
  {
    id: 1,
    name: "BMW M4 Competition",
    type: "Sports Coupe",
    price: 189,
    year: 2024,
    seats: 4,
    transmission: "Auto",
    fuel: "Petrol",
    rating: 4.9,
    reviews: 218,
    mileage: "Unlimited",
    badge: "Popular",
    badgeColor: "crimson",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
    description:
      "The BMW M4 Competition delivers thrilling performance with a twin-turbo inline-six. Perfect for drivers who demand both luxury and speed on every journey.",
  },
  {
    id: 2,
    name: "Tesla Model Y",
    type: "Electric SUV",
    price: 129,
    year: 2024,
    seats: 5,
    transmission: "Auto",
    fuel: "Electric",
    rating: 4.8,
    reviews: 342,
    mileage: "Unlimited",
    badge: "Electric",
    badgeColor: "green",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80",
    description:
      "The Tesla Model Y combines cutting-edge electric technology with SUV practicality. Enjoy zero emissions, autopilot capability, and up to 330 miles of range.",
  },
  {
    id: 3,
    name: "Mercedes GLE 450",
    type: "Luxury SUV",
    price: 219,
    year: 2023,
    seats: 7,
    transmission: "Auto",
    fuel: "Hybrid",
    rating: 4.7,
    reviews: 156,
    mileage: "Unlimited",
    badge: "Luxury",
    badgeColor: "navy",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&q=80",
    description:
      "The Mercedes GLE 450 epitomises luxury motoring. With 7 seats, a powerful hybrid drivetrain, and MBUX infotainment, ideal for families who refuse to compromise.",
  },
  {
    id: 4,
    name: "Porsche 911 Carrera",
    type: "Sports Car",
    price: 299,
    year: 2024,
    seats: 4,
    transmission: "PDK",
    fuel: "Petrol",
    rating: 5.0,
    reviews: 89,
    mileage: "Unlimited",
    badge: "Premium",
    badgeColor: "crimson",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
    description:
      "The Porsche 911 Carrera is an icon of automotive excellence. With a rear-mounted flat-six engine and razor-sharp handling, every drive is an event.",
  },
  {
    id: 5,
    name: "Range Rover Sport",
    type: "Premium SUV",
    price: 249,
    year: 2024,
    seats: 5,
    transmission: "Auto",
    fuel: "Hybrid",
    rating: 4.6,
    reviews: 201,
    mileage: "Unlimited",
    badge: "New",
    badgeColor: "green",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
    description:
      "The Range Rover Sport blends off-road capability with refined on-road luxury. With Dynamic Air Suspension and Terrain Response, it masters any environment.",
  },
  {
    id: 6,
    name: "Audi RS6 Avant",
    type: "Performance Wagon",
    price: 239,
    year: 2023,
    seats: 5,
    transmission: "Auto",
    fuel: "Petrol",
    rating: 4.8,
    reviews: 134,
    mileage: "Unlimited",
    badge: "Hot Deal",
    badgeColor: "crimson",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&q=80",
    description:
      "The Audi RS6 Avant is the ultimate sleeper — a family wagon with a 621hp twin-turbo V8. Devastatingly fast, supremely practical, endlessly impressive.",
  },
];

export default function VehiclesSection() {
  return (
    <>
      <style>{`
        .vs-section {
          padding: 5rem 0;
          background: #f8fafc;
          font-family: var(--font-poppins), sans-serif;
          overflow: hidden;
        }

        .vs-header-wrap {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1.5rem;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1.5rem;
          flex-wrap: wrap;
          margin-bottom: 2.5rem;
        }

        .vs-pill {
          display: inline-block;
          background: #fee2e2;
          color: #dc2626;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 4px 14px;
          border-radius: 100px;
          margin-bottom: 10px;
        }

        .vs-title {
          font-size: clamp(1.8rem, 4vw, 2.6rem);
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 0.5rem;
          letter-spacing: -0.02em;
          line-height: 1.12;
        }

        .vs-subtitle {
          color: #64748b;
          font-size: 0.95rem;
          margin: 0;
        }

        .vs-nav {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-shrink: 0;
        }

        .vs-arrow {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1.5px solid #e2e8f0;
          background: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #334155;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(0,0,0,0.06);
        }

        .vs-arrow:hover {
          background: #dc2626;
          border-color: #dc2626;
          color: #fff;
          box-shadow: 0 4px 16px rgba(220,38,38,0.35);
          transform: scale(1.06);
        }

        .vs-arrow.swiper-button-disabled {
          opacity: 0.3;
          cursor: not-allowed;
          pointer-events: none;
          transform: none;
        }

        .vs-swiper-wrap {
          padding: 0.25rem 1.5rem 3rem;
        }

        .vs-swiper-wrap .swiper {
          overflow: visible;
          padding-bottom: 0.5rem;
        }

        .vs-swiper-wrap .swiper-slide {
          height: auto;
        }

        .vs-swiper-wrap .swiper-pagination {
          bottom: -8px;
        }

        .vs-swiper-wrap .swiper-pagination-bullet {
          width: 7px;
          height: 7px;
          background: #cbd5e1;
          opacity: 1;
          transition: all 0.25s ease;
        }

        .vs-swiper-wrap .swiper-pagination-bullet-active {
          background: #dc2626;
          width: 24px;
          border-radius: 4px;
        }
      `}</style>

      <section id="vehicles" className="vs-section">
        {/* Header */}
        <div className="vs-header-wrap">
          <div>
            <div className="vs-pill">Our Fleet</div>
            <h2 className="vs-title">
              Choose Your
              <br />
              Perfect Ride
            </h2>
            <p className="vs-subtitle">
              Click any car to view full details, photos &amp; book instantly.
            </p>
          </div>

          {/* Custom prev/next arrows */}
          <div className="vs-nav">
            <button className="vs-arrow vs-prev" aria-label="Previous slide">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button className="vs-arrow vs-next" aria-label="Next slide">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Swiper Slider */}
        <div className="vs-swiper-wrap">
          <Swiper
            modules={[Navigation, Pagination, A11y]}
            spaceBetween={20}
            slidesPerView={1.15}
            navigation={{ prevEl: ".vs-prev", nextEl: ".vs-next" }}
            pagination={{ clickable: true }}
            grabCursor
            breakpoints={{
              480: { slidesPerView: 1.4, spaceBetween: 20 },
              640: { slidesPerView: 2.1, spaceBetween: 22 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
              1280: { slidesPerView: 3.2, spaceBetween: 26 },
            }}
          >
            {VEHICLES.map((vehicle) => (
              <SwiperSlide key={vehicle.id}>
                <VehicleCard vehicle={vehicle} />
              </SwiperSlide>
            ))}
            <div className="mt-10"></div>
          </Swiper>
        </div>
      </section>
    </>
  );
}
