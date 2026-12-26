import { ArrowUpRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from './ui/dialog';

const artwork = new URL('./cake-couture-case-study.png', import.meta.url).href;

const wireframe = [
  ['Background', '#F2F2F2'], ['Cards & inputs', '#FFFFFF'],
  ['Image placeholders', '#D6D6D6'], ['Banners & navigation', '#E8E8E8'],
  ['Primary buttons', '#333333'], ['Main text', '#1F1F1F'],
  ['Secondary text', '#454545'], ['Placeholder text', '#575757'],
  ['Border', '#ADADAD'], ['Border', '#B0B0B0'],
  ['Divider', '#CFCFCF'], ['Strong border', '#8C8C8C'],
];

const brand = [
  ['Peach background', '#EAD9CE'], ['Dusty rose buttons & navigation', '#D48686'],
  ['Soft olive banners, badges & active category', '#C7C8A3'], ['Warm white cards', '#FFFAF6'],
  ['Cream inputs', '#FCF4ED'], ['Light gray search & inactive categories', '#D9D9D9'],
  ['Dark brown text', '#261B17'], ['Secondary text', '#64534C'],
  ['Links', '#623432'], ['Rating stars', '#7D4308'],
];

const screens = [
  ['Home', 'Search by name or browse occasion categories. Product cards show photos, names, and ratings at a glance.'],
  ['Login', 'Returning shoppers can sign in with email and password or use the password recovery link.'],
  ['Register', 'New shoppers can create an account with their name, email, and password.'],
  ['Product detail', 'Review photos, ratings, and the description, then choose a cake weight before adding it to the cart.'],
  ['Cart', 'Adjust quantities and see the subtotal, delivery fee, and total before checkout.'],
  ['Checkout', 'Move through delivery, payment, and review before seeing an order confirmation.'],
];

function Palette({ title, colors }: { title: string; colors: string[][] }) {
  return (
    <div className="min-w-0 rounded-2xl border border-[#b8a296] bg-[#FFFAF6] p-4">
      <h4 className="mb-4 text-base font-semibold">{title}</h4>
      <ul className="grid gap-x-3 gap-y-4 min-[380px]:grid-cols-2">
        {colors.map(([label, hex]) => (
          <li key={hex} className="min-w-0 text-sm">
            <div className="mb-1.5 h-7 rounded-md border border-black/20" style={{ backgroundColor: hex }} aria-hidden="true" />
            <span className="block font-medium">{label}</span>
            <span className="font-mono text-[#64534C]">{hex}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CakeCoutureProject() {
  return (
    <Dialog>
      <article className="overflow-hidden rounded-2xl border border-white/15 bg-zinc-900 md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-[1.35fr_1fr]">
        <div className="relative min-h-48 bg-[#EAD9CE] sm:min-h-64">
          <ImageWithFallback
            src={artwork}
            alt="Cake Couture mobile app mockups"
            className="absolute inset-0 h-full w-full object-cover object-[center_53%]"
          />
        </div>
        <div className="flex flex-col items-start justify-center p-6 sm:p-8">
          <p className="mb-3 text-sm font-semibold tracking-widest text-[#efb3b3] uppercase">UX / UI case study</p>
          <h3 className="mb-3 text-3xl font-semibold text-white sm:text-4xl">Cake Couture</h3>
          <p className="mb-5 text-base text-zinc-300">A mobile cake-ordering concept that makes it easier to discover cakes, choose a size, and check out.</p>
          <ul className="mb-6 flex flex-wrap gap-2">
            {['Mobile UX', 'Wireframing', 'Visual Design'].map((tag) => (
              <li key={tag} className="rounded-full bg-white/10 px-3 py-1 text-sm text-zinc-100">{tag}</li>
            ))}
          </ul>
          <DialogTrigger asChild>
            <button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#D48686] px-5 text-sm font-semibold text-[#261B17] hover:bg-[#e5a0a0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F9D3CC]">
              View Case Study <ArrowUpRight size={18} aria-hidden="true" />
            </button>
          </DialogTrigger>
        </div>
      </article>
      <DialogContent className="flex max-h-[90dvh] max-w-[calc(100%-1rem)] flex-col gap-0 overflow-hidden border-[#b8a296] bg-[#EAD9CE] p-0 text-[#261B17] motion-reduce:animate-none sm:max-w-4xl [&>button:last-child]:top-2 [&>button:last-child]:right-2 [&>button:last-child]:grid [&>button:last-child]:size-11 [&>button:last-child]:place-items-center [&>button:last-child]:rounded-full [&>button:last-child]:bg-[#FFFAF6] [&>button:last-child]:text-[#261B17] [&>button:last-child]:opacity-100 [&>button:last-child]:focus-visible:outline-2 [&>button:last-child]:focus-visible:outline-offset-2 [&>button:last-child]:focus-visible:outline-[#623432]">
        <header className="border-b border-[#b8a296] bg-[#FFFAF6] py-4 pl-5 pr-16 sm:pl-8">
          <DialogTitle className="font-serif text-2xl sm:text-3xl">Cake Couture</DialogTitle>
          <DialogDescription className="mt-2 text-[#64534C]">Life Is Sweeter With Cake. · Mobile UX / UI case study</DialogDescription>
        </header>
        <div role="region" aria-label="Case study content" tabIndex={0} className="min-h-0 space-y-8 overflow-y-auto p-5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#623432] sm:p-8">
          <section aria-label="Problem and solution" className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-[#FFFAF6] p-5">
              <h3 className="mb-2 text-lg font-semibold">The problem</h3>
              <p>Ordering a custom cake online can feel confusing and time-consuming when it’s hard to compare options, understand sizes, or see the full cost.</p>
            </div>
            <div className="rounded-2xl bg-[#C7C8A3] p-5">
              <h3 className="mb-2 text-lg font-semibold">The solution</h3>
              <p>Give shoppers a clear path from search and category browsing to weight selection, an editable cart, and a step-by-step checkout.</p>
            </div>
          </section>
          <section>
            <h3 className="mb-3 font-serif text-2xl">From wireframe to visual design</h3>
            <p className="mb-4 text-[#64534C]">Grayscale keeps attention on layout and hierarchy. The final palette adds warmth, with dusty rose for primary actions and soft olive for selected categories and badges.</p>
            <div className="grid gap-4 md:grid-cols-2">
              <Palette title="Wireframe palette" colors={wireframe} />
              <Palette title="Cake Couture palette" colors={brand} />
            </div>
            <p className="mt-4 text-sm text-[#64534C]"><strong className="text-[#261B17]">Typography:</strong> Bodoni Moda for brand and headings; Poppins for body copy and interface text.</p>
          </section>
          <section>
            <h3 className="mb-3 font-serif text-2xl">Final design</h3>
            <figure className="overflow-hidden rounded-2xl border border-[#b8a296] bg-[#FFFAF6]">
              <ImageWithFallback src={artwork} alt="Original Cake Couture presentation board showing the brand palette, mobile mockups, and six key screens." className="block h-auto w-full" />
              <figcaption className="p-4 text-sm text-[#64534C]">Original design board · Mobile app concept</figcaption>
            </figure>
          </section>
          <section>
            <h3 className="mb-3 font-serif text-2xl">Key screens</h3>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {screens.map(([name, description]) => (
                <li key={name} className="rounded-xl bg-[#FFFAF6] p-4">
                  <h4 className="mb-1 font-semibold">{name}</h4>
                  <p className="text-sm text-[#64534C]">{description}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}
