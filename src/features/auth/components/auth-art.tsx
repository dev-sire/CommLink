import Image from "next/image"
import Link from "next/link"

// Two bubbles echo the logo mark; each one holds a piece of the product.
const Bubble = ({ className, children }: { className: string; children: React.ReactNode }) => (
    <div className={`relative rounded-[2rem] p-5 shadow-2xl shadow-black/25 ${className}`}>{children}</div>
)

const Person = ({ initial, color, name, text }: { initial: string; color: string; name: string; text: string }) => (
    <div className="flex gap-3">
        <span className={`grid size-9 shrink-0 place-items-center rounded-lg text-sm font-bold text-white ${color}`}>{initial}</span>
        <p className="text-sm text-slate-700"><b className="block text-slate-900">{name}</b>{text}</p>
    </div>
)

export const AuthArt = () => (
    <aside className="hidden flex-col justify-between gap-10 bg-[#0b1b3f] p-12 text-white lg:flex">
        <Link href="/" className="w-fit">
            <Image src="/logo-light.svg" alt="CommLink, back to home" width={2000} height={424} className="h-8 w-auto" />
        </Link>

        <div aria-hidden className="w-full max-w-md self-center">
            <Bubble className="mr-12 -rotate-2 rounded-bl-md bg-white">
                <p className="mb-4 text-sm font-semibold text-slate-500"># launch-plans</p>
                <div className="grid gap-4">
                    <Person initial="S" color="bg-teal-700" name="Sara" text="Release notes are drafted. Can someone read them?" />
                    <Person initial="O" color="bg-amber-700" name="Omar" text="On it. Replying in a thread." />
                </div>
            </Bubble>
            <Bubble className="ml-24 mt-5 rotate-2 rounded-br-md bg-[#1d63c9]">
                <p className="text-sm">Looks good to me. Ship it 🚀</p>
                <span className="mt-3 inline-block rounded-full bg-white/20 px-3 py-1 text-xs">🎉 3</span>
            </Bubble>
        </div>

        <div>
            <h2 className="max-w-sm text-4xl font-semibold leading-tight">Pick up the conversation where you left it.</h2>
            <p className="mt-3 text-slate-300">Channels, threads and direct messages in one place.</p>
        </div>
    </aside>
)
