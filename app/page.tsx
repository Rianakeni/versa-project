"use client";

import Image from "next/image";
import { useState } from "react";

type ElementData = {
  id: string;
  label: string;
  type: string;
  xAxis: number;
  yAxis: number;
  x?: number;
  y?: number;
  size: number;
  rotation?: number;
  image?: string;
  value?: string;
  animation?: string;
};

type SheetSide = {
  background: string | null;
  images: string[];
  elements: ElementData[];
};

export interface EditableElement {
  id: string;
  x: number;
  y: number;
  xAxis: number;
  yAxis: number;
  size: number;
  type: "text" | "file" | "";
  label: string;
  image: string;
  value: string;
  animation?: string;
}

type Artwork = {
  id: number;
  product: string;
  title: string;
  sku: string;
  description: string;
  shows: number;
  views: number;
  wishlist: number;
  design: {
    sheets: {
      id: string;
      sides: {
        back: SheetSide;
        front: SheetSide;
      };
      noEdit: boolean;
    }[];
  };
};

const artwork: Artwork = {
  id: 1,
  product: "Flyer",
  title:
    "Desain Flyer Penerimaan Mahasiswa Baru Universitas Tahun Akademik 2026",
  sku: "AW2026021300002",
  description:
    "<p>Flyer penerimaan mahasiswa baru universitas untuk tahun akademik 2026 mengusung format persegi panjang vertikal dengan warna dominan biru dan hijau, menciptakan kesan segar dan profesional. Judul besar “Penerimaan Mahasiswa Baru” ditata mencolok di bagian tengah, didukung ilustrasi empat mahasiswa muda dalam pose ceria di depan gedung kampus. Elemen desain menampilkan kotak informasi, ikon pendidikan, dan detail penting seperti syarat pendaftaran dan jadwal. Tema visual menonjolkan semangat edukasi, lingkungan kampus modern, serta inklusivitas, sehingga cocok digunakan oleh institusi pendidikan dalam promosi kepada calon mahasiswa dan orang tua, serta menyasar target pasar pelajar tingkat akhir SMA/SMK sederajat.</p>",
  shows: 5,
  views: 3,
  wishlist: 0,
  design: {
    sheets: [
      {
        id: "sheet_1",
        sides: {
          back: {
            images: [],
            elements: [],
            background: null,
          },
          front: {
            images: [
              "https://storage.googleapis.com/bikin.in/upload/1770954755017-poster_kampus-02.jpg",
            ],
            elements: [
              {
                x: 50,
                y: 24,
                id: "el-0",
                size: 100,
                type: "file",
                image:
                  "https://storage.googleapis.com/bikin.in/upload/1770958669157-Asset_13_3x.png",
                label: "bg",
                value:
                  "https://storage.googleapis.com/bikin.in/upload/1770958669157-Asset_13_3x.png",
                xAxis: 50,
                yAxis: 24,
                animation: "pulse",
              },
              {
                x: 61.69657855185218,
                y: 23.9,
                id: "el-1",
                size: 71,
                type: "file",
                image:
                  "https://storage.googleapis.com/bikin.in/upload/1770958685921-Asset_11_3x.png",
                label: "foto",
                value:
                  "https://storage.googleapis.com/bikin.in/upload/1770958685921-Asset_11_3x.png",
                xAxis: 61.69657855185218,
                yAxis: 23.9,
                animation: "pulse",
              },
              {
                x: 50.66307134647688,
                y: 24.3,
                id: "el-2",
                size: 100,
                type: "",
                image:
                  "https://storage.googleapis.com/bikin.in/upload/1770958733923-Asset_10_3x.png",
                label: "-",
                value:
                  "https://storage.googleapis.com/bikin.in/upload/1770958733923-Asset_10_3x.png",
                xAxis: 50.66307134647688,
                yAxis: 24.3,
                animation: "-",
              },
              {
                x: 11.621430465918133,
                y: 6.1,
                id: "el-3",
                size: 23,
                type: "file",
                image:
                  "https://storage.googleapis.com/bikin.in/upload/1770958778793-Asset_12_3x.png",
                label: "logo",
                value:
                  "https://storage.googleapis.com/bikin.in/upload/1770958778793-Asset_12_3x.png",
                xAxis: 11.621430465918133,
                yAxis: 6.1,
                animation: "pulse",
              },
              {
                x: 51.51180266996729,
                y: 40.9,
                id: "el-4",
                size: 64,
                type: "text",
                image:
                  "https://storage.googleapis.com/bikin.in/upload/1770958802375-Asset_9_3x.png",
                label: "judul",
                value:
                  "https://storage.googleapis.com/bikin.in/upload/1770958802375-Asset_9_3x.png",
                xAxis: 51.51180266996729,
                yAxis: 40.9,
                animation: "pulse",
              },
              {
                x: 26.04986296525506,
                y: 59.099999999999994,
                id: "el-5",
                size: 30,
                type: "text",
                image:
                  "https://storage.googleapis.com/bikin.in/upload/1770958833122-Asset_3_3x.png",
                label: "kata kata",
                value:
                  "https://storage.googleapis.com/bikin.in/upload/1770958833122-Asset_3_3x.png",
                xAxis: 26.04986296525506,
                yAxis: 59.099999999999994,
                animation: "pulse",
              },
              {
                x: 75.55919016886217,
                y: 59.3,
                id: "el-6",
                size: 30,
                type: "text",
                image:
                  "https://storage.googleapis.com/bikin.in/upload/1770958850729-Asset_2_3x.png",
                label: "kata kata",
                value:
                  "https://storage.googleapis.com/bikin.in/upload/1770958850729-Asset_2_3x.png",
                xAxis: 75.55919016886217,
                yAxis: 59.3,
                animation: "pulse",
              },
              {
                x: 25.20113164176465,
                y: 82.1,
                id: "el-7",
                size: 22,
                type: "text",
                image:
                  "https://storage.googleapis.com/bikin.in/upload/1770958870008-Asset_1_3x.png",
                label: "kata kata ",
                value:
                  "https://storage.googleapis.com/bikin.in/upload/1770958870008-Asset_1_3x.png",
                xAxis: 25.20113164176465,
                yAxis: 82.1,
                animation: "pulse",
              },
              {
                x: 26.332773406418532,
                y: 69.69999999999999,
                id: "el-8",
                size: 43,
                type: "text",
                image:
                  "https://storage.googleapis.com/bikin.in/upload/1770958906686-Asset_8_3x.png",
                label: "persyaratan",
                value:
                  "https://storage.googleapis.com/bikin.in/upload/1770958906686-Asset_8_3x.png",
                xAxis: 26.332773406418532,
                yAxis: 69.69999999999999,
                animation: "pulse",
              },
              {
                x: 19.82583325965874,
                y: 88.9,
                id: "el-9",
                size: 30,
                type: "text",
                image:
                  "https://storage.googleapis.com/bikin.in/upload/1770958933766-Asset_7_3x.png",
                label: "beasiswa",
                value:
                  "https://storage.googleapis.com/bikin.in/upload/1770958933766-Asset_7_3x.png",
                xAxis: 19.82583325965874,
                yAxis: 88.9,
                animation: "pulse",
              },
              {
                x: 71.5984439925736,
                y: 66.9,
                id: "el-10",
                size: 30,
                type: "text",
                image:
                  "https://storage.googleapis.com/bikin.in/upload/1770958957401-Asset_6_3x.png",
                label: "waktu pendaftaran",
                value:
                  "https://storage.googleapis.com/bikin.in/upload/1770958957401-Asset_6_3x.png",
                xAxis: 71.5984439925736,
                yAxis: 66.9,
                animation: "pulse",
              },
              {
                x: 77.25665281584298,
                y: 80.10000000000001,
                id: "el-11",
                size: 30,
                type: "text",
                image:
                  "https://storage.googleapis.com/bikin.in/upload/1770958988970-Asset_5_3x.png",
                label: "email",
                value:
                  "https://storage.googleapis.com/bikin.in/upload/1770958988970-Asset_5_3x.png",
                xAxis: 77.25665281584298,
                yAxis: 80.10000000000001,
                animation: "pulse",
              },
              {
                x: 77.25665281584298,
                y: 87.9,
                id: "el-12",
                size: 30,
                type: "text",
                image:
                  "https://storage.googleapis.com/bikin.in/upload/1770959001186-Asset_4_3x.png",
                label: "nomor",
                value:
                  "https://storage.googleapis.com/bikin.in/upload/1770959001186-Asset_4_3x.png",
                xAxis: 77.25665281584298,
                yAxis: 87.9,
                animation: "pulse",
              },
            ],
            background:
              "https://storage.googleapis.com/bikin.in/upload/1770958663324-poster_kampus-01.jpg",
          },
        },
        noEdit: false,
      },
    ],
  },
};

const previewSheet = artwork.design.sheets[0].sides.front;

function ArtworkPreview({ sheet }: { sheet: SheetSide }) {
  const [zoom, setZoom] = useState(0.7);
  const [canvasRotation, setCanvasRotation] = useState(0);
  const [editableElements, setEditableElements] = useState<ElementData[]>(() =>
    sheet.elements.map((element) => ({
      ...element,
      rotation: element.rotation ?? 0,
    })),
  );

  const rotateElement = (id: string, delta: number) => {
    setEditableElements((prev) =>
      prev.map((element) =>
        element.id === id
          ? { ...element, rotation: ((element.rotation ?? 0) + delta) % 360 }
          : element,
      ),
    );
  };

  const zoomIn = () => setZoom((current) => Math.min(1.5, current + 0.1));
  const zoomOut = () => setZoom((current) => Math.max(0.4, current - 0.1));
  const resetView = () => {
    setZoom(0.7);
    setCanvasRotation(0);
  };
  const rotateCanvas = (delta: number) =>
    setCanvasRotation((current) => (current + delta) % 360);

  return (
    <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            Artwork Preview
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2 rounded-3xl bg-slate-50 px-3 py-2 text-sm text-slate-600">
          <button
            type="button"
            onClick={zoomOut}
            className="rounded-full bg-white px-3 py-2 text-slate-700 shadow-sm transition hover:bg-slate-100"
          >
            −
          </button>
          <button
            type="button"
            onClick={zoomIn}
            className="rounded-full bg-white px-3 py-2 text-slate-700 shadow-sm transition hover:bg-slate-100"
          >
            +
          </button>
          <button
            type="button"
            onClick={() => rotateCanvas(-15)}
            className="rounded-full bg-white px-3 py-2 text-slate-700 shadow-sm transition hover:bg-slate-100"
          >
            ↺
          </button>
          <button
            type="button"
            onClick={() => rotateCanvas(15)}
            className="rounded-full bg-white px-3 py-2 text-slate-700 shadow-sm transition hover:bg-slate-100"
          >
            ↻
          </button>
          <button
            type="button"
            onClick={resetView}
            className="rounded-full bg-white px-3 py-2 text-slate-700 shadow-sm transition hover:bg-slate-100"
          >
            Reset
          </button>
          <span className="ml-2 font-semibold">
            Scale: {Math.round(zoom * 100)}%
          </span>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-900/5 shadow-inner">
        <div className="relative aspect-[4/5] w-full bg-slate-950">
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ transform: `rotate(${canvasRotation}deg)` }}
          >
            <div
              className="relative h-full w-full origin-center transition-transform"
              style={{ transform: `scale(${zoom})` }}
            >
              {sheet.background ? (
                <Image
                  src={sheet.background}
                  alt="Artwork background"
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-slate-400">
                  No preview background available
                </div>
              )}

              {/* PERBAIKAN UTAMA: Render potongan gambar layer dinamis */}
              {editableElements.map((element) => {
                const badgeColor =
                  element.type === "text" ? "bg-cyan-600" : "bg-amber-500";
                const rotation = element.rotation ?? 0;

                if (element.type === "") {
                  return (
                    <img
                      key={element.id}
                      src={element.image}
                      alt="Decorative layer"
                      className="absolute object-contain pointer-events-none select-none"
                      style={{
                        left: `${element.xAxis}%`,
                        top: `${element.yAxis}%`,
                        width: `${element.size}%`,
                        transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
                      }}
                    />
                  );
                }

                return (
                  <div
                    key={element.id}
                    className="absolute group flex flex-col items-center justify-center transition-all"
                    style={{
                      left: `${element.xAxis}%`,
                      top: `${element.yAxis}%`,
                      width: `${element.size}%`,
                      transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
                    }}
                  >
                    {element.image && (
                      <img
                        src={element.image}
                        alt={element.label}
                        className="w-full h-auto object-contain pointer-events-none select-none"
                      />
                    )}
                    <div className="absolute inset-0 border border-dashed border-blue-400 group-hover:border-2 group-hover:border-blue-500 group-hover:bg-blue-500/10 rounded-lg transition-all flex items-center justify-center">
                      <span
                        className={
                          badgeColor +
                          " rounded-full px-2 py-0.5 text-[9px] font-bold text-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
                        }
                      >
                        {element.label ? `Edit ${element.label}` : element.type}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        rotateElement(element.id, 15);
                      }}
                      className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white border border-slate-200 p-1 text-[10px] font-bold text-slate-800 shadow-md transition hover:bg-slate-100 opacity-0 group-hover:opacity-100 z-20"
                    >
                      ↻
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-950">
      <main className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-10 lg:px-8">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                Artwork Detail
              </p>
              <h1 className="mt-2 max-w-3xl text-3xl font-semibold leading-tight text-slate-950">
                {artwork.title}
              </h1>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="rounded-2xl bg-slate-50 px-4 py-3 text-slate-700 shadow-sm">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Product
                </p>
                <p className="mt-1 text-base font-medium">{artwork.product}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 px-4 py-3 text-slate-700 shadow-sm">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  SKU
                </p>
                <p className="mt-1 text-base font-medium">{artwork.sku}</p>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
          <ArtworkPreview sheet={previewSheet} />

          <aside className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="space-y-4">
              <div className="rounded-3xl p-4 bg-pink-50">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
                  Artwork summary
                </p>
                <div className="mt-4 grid gap-3 text-sm text-slate-700">
                  <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
                    <span className="text-slate-500">Views</span>
                    <span className="font-semibold text-slate-900">
                      {artwork.views}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
                    <span className="text-slate-500">Wishlist</span>
                    <span className="font-semibold text-slate-900">
                      {artwork.wishlist}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
                    <span className="text-slate-500">Shows</span>
                    <span className="font-semibold text-slate-900">
                      {artwork.shows}
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl p-4 bg-pink-50">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
                  Product details
                </p>
                <dl className="mt-4 grid gap-3 text-sm text-slate-700">
                  {/* PERBAIKAN: Spasi judul vertikal yang rapi */}
                  <div className="flex flex-col gap-1 rounded-2xl bg-white px-4 py-3 shadow-sm">
                    <dt className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                      Title
                    </dt>
                    <dd className="font-medium text-slate-900 leading-relaxed">
                      {artwork.title}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
                    <dt className="text-slate-500">Product</dt>
                    <dd className="font-medium text-slate-900">
                      {artwork.product}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
                    <dt className="text-slate-500">SKU</dt>
                    <dd className="font-medium text-slate-900">
                      {artwork.sku}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="rounded-3xl bg-slate-50 p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Description
                </h3>
              </div>
              <div
                className="mt-4 space-y-3 text-sm leading-7 text-slate-700"
                dangerouslySetInnerHTML={{ __html: artwork.description }}
              />
              <button
                type="button"
                className="mt-6 w-full rounded-2xl bg-pink-600 py-3 font-semibold text-white transition hover:bg-blue-700 shadow-md"
              >
                Place Order
              </button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
