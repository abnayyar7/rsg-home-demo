import Link from "next/link";

export default function DemoHub() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-xl text-center">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
          Demo Home Pages
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          Choose a concept to preview. (Only Demo Home Page 1 is implemented
          right now.)
        </p>

        <div className="mt-10 grid gap-4">
          <Link
            href="/home1"
            className="block rounded-2xl border border-slate-200 bg-white p-5 hover:bg-slate-50 transition"
          >
            <p className="text-lg font-medium">Demo Home Page 1</p>
            <p className="mt-1 text-sm text-slate-600">
              Interactive Vertical Accordion (The Curtain)
            </p>
          </Link>

          <Link
            href="/home2"
            className="block rounded-2xl border border-slate-200 bg-white p-5 hover:bg-slate-50 transition"
          >
            <p className="text-lg font-medium">Demo Home Page 2</p>
            <p className="mt-1 text-sm text-slate-600">
              The Intelligent Portal (Immersive Cinematic)
            </p>
          </Link>

          <Link
            href="/home3"
            className="block rounded-2xl border border-slate-200 bg-white p-5 hover:bg-slate-50 transition"
          >
            <p className="text-lg font-medium">Demo Home Page 3</p>
            <p className="mt-1 text-sm text-slate-600">
              The Viewfinder Carousel. (Full-Screen Immersion)
            </p>
          </Link>
          <Link
            href="/home4"
            className="block rounded-2xl border border-slate-200 bg-white p-5 hover:bg-slate-50 transition"
          >
            <p className="text-lg font-medium">Demo Home Page 4</p>
            <p className="mt-1 text-sm text-slate-600">
              The X-Ray Lens. (Vision vs. Reality)
            </p>
          </Link>
          <Link
            href="/home5"
            className="block rounded-2xl border border-slate-200 bg-white p-5 hover:bg-slate-50 transition"
          >
            <p className="text-lg font-medium">Demo Home Page 5</p>
            <p className="mt-1 text-sm text-slate-600">Clip Path Carousel.</p>
          </Link>
          <Link
            href="/home6"
            className="block rounded-2xl border border-slate-200 bg-white p-5 hover:bg-slate-50 transition"
          >
            <p className="text-lg font-medium">Demo Home Page 6</p>
            <p className="mt-1 text-sm text-slate-600">Hero Content Rich.</p>
          </Link>
        </div>
      </div>
    </main>
  );
}
