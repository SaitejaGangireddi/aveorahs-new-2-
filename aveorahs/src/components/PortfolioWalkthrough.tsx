"use client";
import React, { useState } from "react";
import { ArrowUpRight, MapPin, X } from "lucide-react";

interface GalleryImage {
  src: string;
  alt: string;
  projectTitle: string;
  category: "commercial" | "residential";
}

interface Project {
  id: string;
  category: "commercial" | "residential";
  title: string;
  location: string;
  scope: string;
  coverImg: string;
  images: GalleryImage[];
}

const skinClinicImages: GalleryImage[] = [
  {
    src: "https://res.cloudinary.com/dmkjnuolr/image/upload/f_auto,q_auto,w_800/v1797911325/_AS_0670_xbmu3a.jpg",
    alt: "Skin Clinic Kondapur - Reception & Waiting Lounge",
    projectTitle: "Skin Clinic, Kondapur",
    category: "commercial",
  },
  {
    src: "https://res.cloudinary.com/dmkjnuolr/image/upload/f_auto,q_auto,w_800/v1797911332/_AS_0798_vnehyu.jpg",
    alt: "Skin Clinic Kondapur - Wave Cove Corridor",
    projectTitle: "Skin Clinic, Kondapur",
    category: "commercial",
  },
  {
    src: "https://res.cloudinary.com/dmkjnuolr/image/upload/f_auto,q_auto,w_800/v1797911328/_AS_0748_s8fly8.jpg",
    alt: "Skin Clinic Kondapur - Textured Botanical Feature Wall",
    projectTitle: "Skin Clinic, Kondapur",
    category: "commercial",
  },
  {
    src: "https://res.cloudinary.com/dmkjnuolr/image/upload/f_auto,q_auto,w_800/v1797911327/_AS_0723_dolfvz.jpg",
    alt: "Skin Clinic Kondapur - Lounge Corner Seating",
    projectTitle: "Skin Clinic, Kondapur",
    category: "commercial",
  },
  {
    src: "https://res.cloudinary.com/dmkjnuolr/image/upload/f_auto,q_auto,w_800/v1797911325/_AS_0691_wjdkjr.jpg",
    alt: "Skin Clinic Kondapur - Pharmacy Counter",
    projectTitle: "Skin Clinic, Kondapur",
    category: "commercial",
  },
  {
    src: "https://res.cloudinary.com/dmkjnuolr/image/upload/f_auto,q_auto,w_800/v1797911337/_AS_0925_krwvqg.jpg",
    alt: "Skin Clinic Kondapur - Treatment Room Interior",
    projectTitle: "Skin Clinic, Kondapur",
    category: "commercial",
  },
];

const residentialImages: GalleryImage[] = [
  {
    src: "https://res.cloudinary.com/dmkjnuolr/image/upload/f_auto,q_auto,w_800/v1798517149/01_TV_Wall_dta2ec.png",
    alt: "Residential Project - Living Room TV Unit with Fluted Wood & Marble Backdrop",
    projectTitle: "Residential Interiors",
    category: "residential",
  },
  {
    src: "https://res.cloudinary.com/dmkjnuolr/image/upload/f_auto,q_auto,w_800/v1798517156/02_Kids_Bedroom_ihtuub.png",
    alt: "Residential Project - Kids Bedroom with Ganesh & Space Wallpaper",
    projectTitle: "Residential Interiors",
    category: "residential",
  },
  {
    src: "https://res.cloudinary.com/dmkjnuolr/image/upload/f_auto,q_auto,w_800/v1798517150/03_Mural_Living_Room_lxyh8q.png",
    alt: "Residential Project - Living Room Lounge with Radha-Krishna Feature Mural",
    projectTitle: "Residential Interiors",
    category: "residential",
  },
  {
    src: "https://res.cloudinary.com/dmkjnuolr/image/upload/f_auto,q_auto,w_800/v1798517149/04_Vanity_rgvduy.png",
    alt: "Residential Project - Arched Vanity & Washbasin Nook with Pichwai Wallpaper",
    projectTitle: "Residential Interiors",
    category: "residential",
  },
  {
    src: "https://res.cloudinary.com/dmkjnuolr/image/upload/f_auto,q_auto,w_800/v1798517150/05_Bedroom_byomrc.png",
    alt: "Residential Project - Master Bedroom with Matte Charcoal Wardrobes",
    projectTitle: "Residential Interiors",
    category: "residential",
  },
];

const projects: Project[] = [
  {
    id: "skin-clinic-kondapur",
    category: "commercial",
    title: "Skin Clinic, Kondapur",
    location: "Kondapur, Hyderabad",
    scope: "Commercial Interior • 6 Site Photos",
    coverImg: skinClinicImages[0].src,
    images: skinClinicImages,
  },
  {
    id: "residential-site",
    category: "residential",
    title: "Residential Interiors",
    location: "Hyderabad",
    scope: "Full Home Interior • 5 Site Photos",
    coverImg: residentialImages[2].src,
    images: residentialImages,
  },
];

// Interleaved / jumbled mix of both projects (fixed order to prevent hydration mismatch)
const mixedGallery: GalleryImage[] = [
  skinClinicImages[0],
  residentialImages[0],
  skinClinicImages[2],
  residentialImages[2],
  skinClinicImages[1],
  residentialImages[4],
  skinClinicImages[3],
  residentialImages[1],
  skinClinicImages[4],
  residentialImages[3],
  skinClinicImages[5],
];

export default function PortfolioWalkthrough() {
  const [filter, setFilter] = useState<"all" | "commercial" | "residential">("all");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section
      id="portfolio"
      className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-[#C98242]/20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-[10px] font-semibold tracking-[0.35em] uppercase text-[#E5C158]">
            Selected Works
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight mt-2">
            Curated Architectural Living
          </h2>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {(["all", "commercial", "residential"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-full text-[11px] font-semibold tracking-wider uppercase transition-all ${
                filter === tab
                  ? "bg-[#E5C158] text-[#241815] shadow-lg shadow-[#E5C158]/20"
                  : "bg-[#2B1E1A] text-[#D6C7B2] hover:text-white border border-[#C98242]/30"
              }`}
            >
              {tab === "all" ? "All Works" : tab}
            </button>
          ))}
        </div>
      </div>

      {/* 2 Real Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((item) => (
          <div
            key={item.id}
            id={item.id}
            onClick={() => setActiveProject(item)}
            className="group cursor-pointer rounded-3xl overflow-hidden bg-[#241815] border border-[#C98242]/30 hover:border-[#E5C158]/60 transition-all duration-500 flex flex-col shadow-xl"
          >
            <div className="relative h-80 overflow-hidden">
              <img
                src={item.coverImg}
                alt={item.title}
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#241815] via-transparent to-transparent" />
              <div className="absolute top-4 right-4 p-3 rounded-full bg-[#1A1210]/80 backdrop-blur-md text-white border border-white/10 group-hover:bg-[#E5C158] group-hover:text-[#241815] transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
              <div>
                <span className="text-[10px] font-semibold tracking-widest text-[#E5C158] uppercase">
                  {item.location} • {item.images.length} Site Photos
                </span>
                <h3 className="text-xl sm:text-2xl font-serif text-white mt-1 group-hover:text-[#F3E2B4] transition-colors">
                  {item.title}
                </h3>
              </div>
              <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs text-[#D6C7B2]">
                <span>{item.scope}</span>
                <span className="text-[#E5C158] font-medium flex items-center gap-1">
                  View Photos <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mixed / Jumbled Site Gallery */}
      <div
        id="gallery"
        className="mt-24 pt-20 border-t border-[#C98242]/20"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[10px] font-semibold tracking-[0.35em] uppercase text-[#E5C158]">
              Project Highlights
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif text-white tracking-tight mt-2">
              Site Gallery
            </h3>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#241815] border border-[#C98242]/30 text-xs text-[#D6C7B2]">
            <MapPin className="w-3.5 h-3.5 text-[#E5C158]" />
            <span>Hyderabad • {mixedGallery.length} Selected Photos</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mixedGallery.map((image, idx) => (
            <div
              key={image.src}
              onClick={() => {
                const match = projects.find((p) => p.category === image.category);
                if (match) setActiveProject(match);
              }}
              className="group cursor-pointer relative rounded-2xl overflow-hidden bg-[#241815] border border-[#C98242]/25 hover:border-[#E5C158]/60 transition-all duration-500 shadow-lg"
            >
              <div className="relative h-64 sm:h-72 overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#241815]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-[10px] font-semibold tracking-widest uppercase text-[#F3E2B4]">
                    {image.projectTitle}
                  </span>
                  <span className="text-[10px] text-[#D6C7B2]">
                    {String(idx + 1).padStart(2, "0")} / {mixedGallery.length}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#1A1210] border border-[#C98242]/40 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveProject(null)}
              aria-label="Close project gallery"
              className="sticky top-0 float-right p-2.5 rounded-full bg-[#241815] text-white border border-[#C98242]/40 hover:bg-[#E5C158] hover:text-[#241815] transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-8 pr-12">
              <span className="text-[10px] font-semibold tracking-[0.35em] uppercase text-[#E5C158]">
                {activeProject.location} • {activeProject.images.length} Site Photos
              </span>
              <h3 className="text-2xl sm:text-4xl font-serif text-white tracking-tight mt-1">
                {activeProject.title}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {activeProject.images.map((img, i) => (
                <div
                  key={img.src}
                  className="rounded-2xl overflow-hidden bg-[#241815] border border-[#C98242]/25"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    decoding="async"
                    className="w-full h-64 sm:h-72 object-cover"
                  />
                  <div className="px-4 py-3 text-xs text-[#D6C7B2] flex items-center justify-between">
                    <span className="truncate">{img.alt}</span>
                    <span className="text-[#E5C158] font-mono shrink-0 ml-2">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
