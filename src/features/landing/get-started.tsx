import Link from "next/link";

import styles from "./landing.module.css";

const JOIN_CODE = ["K", "7", "M", "2", "Q", "X"];

const steps = [
    {
        title: "Create your account",
        body: "Sign up with an email and password, or continue with GitHub or Google.",
    },
    {
        title: "Create a workspace",
        body: "Name it after your team or project. You become its admin.",
    },
    {
        title: "Add channels",
        body: "As admin, create a channel for each topic, such as #general or #launch-plans.",
    },
    {
        title: "Invite your team",
        body: "Open the workspace menu and choose Invite people. Share the link along with the six-character join code.",
        extra: (
            <span className="mt-3 flex gap-x-1.5" role="img" aria-label="Example join code K 7 M 2 Q X">
                {JOIN_CODE.map((char, i) => (
                    <span
                        key={i}
                        aria-hidden="true"
                        className="flex size-9 items-center justify-center rounded-md border border-[#b9c6e4] bg-white text-base font-semibold"
                    >
                        {char}
                    </span>
                ))}
            </span>
        ),
    },
    {
        title: "Start talking",
        body: "Post in a channel, message a teammate directly, or reply to a message in a thread.",
    },
];

export const GetStarted = ({ cta }: { cta: { href: string; label: string } }) => (
    <section id="get-started" className="scroll-mt-20 bg-white py-20 sm:py-28">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
            <div className="lg:sticky lg:top-24 lg:self-start">
                <h2 className={`${styles.display} text-4xl font-bold leading-[1.05] sm:text-5xl`}>
                    Up and running in five steps
                </h2>
                <p className="mt-5 max-w-[42ch] text-[17px] leading-relaxed text-[#3b4766]">
                    You don&apos;t need to install anything. Create a workspace, bring your team in, and start
                    your first conversation.
                </p>
                <Link
                    href={cta.href}
                    className="mt-8 inline-flex rounded-md bg-[#001a6e] px-5 py-3 font-semibold text-white transition hover:bg-[#074799] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#074799]"
                >
                    {cta.label}
                </Link>
            </div>

            <ol>
                {steps.map((step, i) => (
                    <li key={step.title} className="relative pb-10 pl-14 last:pb-0">
                        <span
                            className={`${styles.display} absolute left-0 top-0 flex size-10 items-center justify-center rounded-full bg-[#001a6e] text-lg font-semibold text-white`}
                            aria-hidden="true"
                        >
                            {i + 1}
                        </span>
                        {i < steps.length - 1 && (
                            <span className="absolute bottom-0 left-5 top-12 w-px bg-[#c4d0ea]" aria-hidden="true" />
                        )}
                        <h3 className={`${styles.display} text-xl font-semibold`}>{step.title}</h3>
                        <p className="mt-1 max-w-[52ch] text-[17px] leading-relaxed text-[#3b4766]">{step.body}</p>
                        {step.extra}
                    </li>
                ))}
            </ol>
        </div>
    </section>
);

export const SelfHost = () => (
    <section className="bg-[#eef3fb] py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
            <div>
                <h2 className={`${styles.display} text-3xl font-bold sm:text-4xl`}>Run your own copy</h2>
                <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-[#3b4766]">
                    CommLink is a Next.js app on Convex. Install the dependencies, start Convex to create your
                    backend, then start the app.
                </p>
                <p className="mt-3 max-w-[46ch] text-[17px] leading-relaxed text-[#3b4766]">
                    Add your Convex Auth keys to the deployment, plus OAuth credentials if you want GitHub or
                    Google sign-in.
                </p>
            </div>
            <pre className="overflow-x-auto rounded-[10px] bg-[#0e1730] p-5 font-mono text-sm leading-7 text-[#dbe4ff]">
                <code>{`npm install
npx convex dev   # leave running, it syncs your backend
npm run dev      # in a second terminal`}</code>
            </pre>
        </div>
    </section>
);
