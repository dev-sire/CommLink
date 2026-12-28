import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const columns = [
    { title: "Product", links: [["Demo", "#demo"], ["Features", "#features"], ["FAQ", "#faq"]] },
    { title: "Start", links: [["Get started", "#get-started"], ["Sign in", "/auth"], ["Create a workspace", "/auth?flow=signUp"]] },
    { title: "Author", links: [["Aman Shahid on GitHub", "https://github.com/dev-sire"]] },
];

export function CtaFooter({ cta, isSignedIn }: { cta: { href: string; label: string }; isSignedIn: boolean }) {
    return (
        <footer className="bg-white px-4 sm:px-6">
            <div className="mx-auto max-w-6xl pt-16">
                <div className="rounded-2xl bg-[#074799] px-6 py-14 text-center text-white sm:px-12 sm:py-16">
                    <h2 className="mx-auto max-w-xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                        Start a workspace for your team.
                    </h2>
                    <p className="mx-auto mt-4 max-w-md text-[#dce7f8]">
                        Channels, threads and direct messages, in your browser.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <Link href={cta.href} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-[#074799]">
                            {cta.label} <ArrowRight className="size-4" />
                        </Link>
                        {!isSignedIn && (
                            <Link href="/auth" className="rounded-full border border-white/40 px-6 py-3 font-semibold hover:bg-white/10">
                                Sign in
                            </Link>
                        )}
                    </div>
                </div>

                <div className="grid gap-10 py-14 sm:grid-cols-[1.5fr_repeat(3,1fr)]">
                    <div>
                        <Image src="/logo.svg" alt="CommLink" width={2000} height={424} className="h-7 w-auto" />
                        <p className="mt-3 max-w-xs text-sm text-slate-600">Open-source team chat.</p>
                    </div>
                    {columns.map((column) => (
                        <nav key={column.title} aria-label={column.title}>
                            <h2 className="text-sm font-semibold">{column.title}</h2>
                            <ul className="mt-4 grid gap-2.5 text-sm">
                                {column.links.map(([label, href]) => (
                                    <li key={label}>
                                        <a href={href} className="text-slate-600 hover:text-slate-900">{label}</a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>

                <p className="border-t py-6 text-xs text-slate-500">© {new Date().getFullYear()} CommLink</p>
            </div>
        </footer>
    );
}
