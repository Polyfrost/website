import { createFileRoute, Link } from '@tanstack/react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef, useState } from 'react';
import DownloadDropdown, { fallbackRelease, getDownloads, modpackUrl, prismGuideUrl } from '#/components/DownloadDropdown';
import InfoCard from '#/components/InfoCard';
import BagIcon from '#/components/icons/Bag';
import ChecklistIcon from '#/components/icons/Checklist';
import ClickIcon from '#/components/icons/Click';
import ColorIcon from '#/components/icons/Color';
import CubeIcon from '#/components/icons/Cube';
import DiscordIcon from '#/components/icons/Discord';
import GitHubIcon from '#/components/icons/GitHub';
import HUDIcon from '#/components/icons/HUD';
import LightningIcon from '#/components/icons/Lightning';
import SettingsIcon from '#/components/icons/Settings';
import SmileIcon from '#/components/icons/Smile';
import StarIcon from '#/components/icons/Star';
import UIIcon from '#/components/icons/UI';
import Marquee from '#/components/Marquee';
import MediaCarousel, { type MediaCarouselHandle } from '#/components/MediaCarousel';
import ModCard from '#/components/ModCard';
import Rolling from '#/components/Rolling';
import ShowcaseButton from '#/components/ShowcaseButton';
import StatCard from '#/components/StatCard';
import LinkButton from '#/components/LinkButton';
import { createServerFn } from '@tanstack/react-start';
import { createCache } from '#/lib/cache';
import Icon from '#/components/Icon';
import CountUp from '#/components/CountUp';
import { motion } from 'framer-motion';

const noMods = { arr1: [], arr2: [] };

const loadMods = createCache(async (): Promise<any[]> => {
    const response = await fetch('https://data-v2.polyfrost.org/oneclient/mods.json');

    if (!response.ok) throw new Error(`Polyfrost data responded ${response.status}`);

    const mods = await response.json();
    if (!Array.isArray(mods?.mods)) throw new Error('Malformed mods.json');

    return mods.mods;
});

const getMods = createServerFn({ method: 'GET' }).handler(async () => {
    const mods = await loadMods();
    if (!mods) return noMods;

    const filteredMods = mods.filter((mod: any) => mod.priority > 0).map((mod: any) => ({ ...mod, on: mod.enabledByDefault }));

    const remaining = 50 - filteredMods.length;
    if (remaining > 0) {
        const additionalMods = mods.filter((mod: any) => mod.priority === 0).map((mod: any) => ({ ...mod, on: mod.enabledByDefault }));

        for (let i = additionalMods.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [additionalMods[i], additionalMods[j]] = [additionalMods[j], additionalMods[i]];
        }

        filteredMods.push(...additionalMods.slice(0, remaining));
    }

    return { arr1: filteredMods.slice(0, 25), arr2: filteredMods.slice(25, 50) };
});

export const Route = createFileRoute('/projects/oneclient')({
    component: Oneclient,
    staleTime: Infinity,
    loader: () =>
        Promise.all([getDownloads().catch(() => fallbackRelease), getMods().catch(() => noMods)]).then(([downloads, mods]) => ({
            downloads,
            mods,
        })),
});

function Oneclient() {
    const carousel = useRef<MediaCarouselHandle>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const hero = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const el = hero.current;
        if (!el) return;

        gsap.registerPlugin(ScrollTrigger);

        const animation = gsap.fromTo(
            el,
            { rotateX: 6 },
            {
                rotateX: 0,
                ease: 'none',
                scrollTrigger: {
                    start: 0,
                    end: () => window.innerHeight * 0.6,
                    scrub: 0.5,
                    invalidateOnRefresh: true,
                },
            }
        );

        return () => {
            animation.scrollTrigger?.kill();
            animation.kill();
            gsap.set(el, { clearProps: 'transform' });
        };
    }, []);

    return (
        <>
            <section className="relative">
                <div className="min-h-screen justify-center items-center flex flex-col sm:gap-10 gap-6 px-4">
                    <div className="absolute h-482 w-482 -translate-y-36 -z-10 glow" />
                    <div className="absolute h-482 w-482 translate-x-184 translate-y-209 -z-10 glow" />
                    <div className="absolute h-482 w-482 -translate-x-266 translate-y-334 -z-10 glow" />
                    <div className="absolute h-482 w-482 translate-x-250 translate-y-600 -z-10 glow" />
                    <div className="absolute h-482 w-482 -translate-x-300 translate-y-800 -z-10 glow" />
                    <div className="absolute h-482 w-482 translate-x-150 translate-y-1000 -z-10 glow" />
                    <div className="absolute h-482 w-482 -translate-x-275 translate-y-1300 -z-10 glow" />
                    <div className="absolute h-482 w-482 translate-x-310 translate-y-1500 -z-10 glow" />
                    <div className="absolute h-482 w-482 translate-y-1750 -z-10 glow" />
                    <h1 className="sm:text-5xl text-4xl font-light max-w-3xl text-center pt-36 animate-enter">
                        The one client <span className="font-medium">you&apos;ll ever need.</span>
                    </h1>
                    <p className="sm:text-lg text-base font-light max-w-3xl text-center animate-enter" style={{ animationDelay: '0.2s' }}>
                        OneClient ships the most bleeding edge mods, while being <b>open source</b> and community driven.
                    </p>
                    <div className="flex flex-col items-center gap-4 sm:w-fit w-full">
                        <div className="flex sm:flex-row flex-col gap-4 items-center sm:w-fit w-full">
                            <DownloadDropdown {...Route.useLoaderData().downloads} className="sm:py-1.5 py-1 px-2 sm:w-fit w-full" labelClassName="sm:text-lg! text-base!" color="blue" delay={0.3} />
                            <LinkButton icon={<DiscordIcon className="sm:w-6 sm:h-6 w-5 h-5" />} label="Support" color="primary" className="sm:py-1.5 py-1 px-2 sm:w-fit w-full" labelClassName="sm:text-lg! text-base!" href="/discord" delay={0.4} />
                            <LinkButton
                                icon={<GitHubIcon className="sm:w-6 sm:h-6 w-5 h-5" />}
                                label="View on GitHub"
                                color="primary"
                                className="sm:py-1.5 py-1 px-2 sm:w-fit w-full"
                                labelClassName="sm:text-lg! text-base!"
                                href="https://github.com/Polyfrost/OneLauncher"
                                delay={0.5}
                            />
                        </div>
                        <p className="text-sm font-light text-white/60 light:text-black/60 text-center animate-enter" style={{ animationDelay: '0.6s' }}>
                            Download standalone via our{' '}
                            <a
                                href={modpackUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-white/90 light:text-black/90 underline decoration-white/30 light:decoration-black/30 hover:decoration-white light:hover:decoration-black underline-offset-4 duration-300"
                            >
                                Modrinth modpack
                            </a>{' '}
                            (1.21.1+) or{' '}
                            <Link
                                to={prismGuideUrl}
                                className="text-white/90 light:text-black/90 underline decoration-white/30 light:decoration-black/30 hover:decoration-white light:hover:decoration-black underline-offset-4 duration-300"
                            >
                                Prism instance
                            </Link>{' '}
                            (1.8.9)
                        </p>
                    </div>
                    <div className="perspective-normal transform-3d animate-hover max-w-5xl">
                        <div ref={hero} className="animate-fade" style={{ animationDelay: '0.5s' }}>
                            <img src="/heroimagelight.webp" alt="Hero light" className="light:block hidden" />
                            <img src="/heroimage.webp" alt="Hero dark" className="light:hidden" />
                        </div>
                    </div>
                </div>
            </section>
            <section id="features" className="relative">
                <div className="bg-primary/45 light:bg-primary-light/45 border-y border-y-white/10 light:border-y-white/15 py-12 backdrop-blur-[32px]">
                    <div className="justify-center items-center flex flex-col gap-12 px-4">
                        <div className="flex flex-row max-w-5xl w-full mx-auto justify-between gap-2">
                            <ShowcaseButton
                                icon={<UIIcon className="sm:w-8 sm:h-8 w-6 h-6 text-white/75 light:text-black/75 group-hover:text-white group-hover:light:text-black duration-300" />}
                                label="User Interface"
                                targetIndex={0}
                                activeIndex={activeIndex}
                                goTo={(index) => carousel.current?.goTo(index)}
                            />
                            <ShowcaseButton
                                icon={<ColorIcon className="sm:w-8 sm:h-8 w-6 h-6 text-white/75 light:text-black/75 group-hover:text-white group-hover:light:text-black duration-300" />}
                                label="UI Themes"
                                targetIndex={1}
                                activeIndex={activeIndex}
                                goTo={(index) => carousel.current?.goTo(index)}
                            />
                            <ShowcaseButton
                                icon={<HUDIcon className="sm:w-8 sm:h-8 w-6 h-6 text-white/75 light:text-black/75 group-hover:text-white group-hover:light:text-black duration-300" />}
                                label="HUD Options"
                                targetIndex={2}
                                activeIndex={activeIndex}
                                goTo={(index) => carousel.current?.goTo(index)}
                            />
                            <ShowcaseButton
                                icon={<SettingsIcon className="sm:w-8 sm:h-8 w-6 h-6 text-white/75 light:text-black/75 group-hover:text-white group-hover:light:text-black duration-300" />}
                                label="Mod Settings"
                                targetIndex={3}
                                activeIndex={activeIndex}
                                goTo={(index) => carousel.current?.goTo(index)}
                            />
                            <ShowcaseButton
                                icon={<CubeIcon className="sm:w-8 sm:h-8 w-6 h-6 text-white/75 light:text-black/75 group-hover:text-white group-hover:light:text-black duration-300" />}
                                label="World Hosting"
                                targetIndex={4}
                                activeIndex={activeIndex}
                                goTo={(index) => carousel.current?.goTo(index)}
                            />
                        </div>
                        <MediaCarousel
                            ref={carousel}
                            onIndexChange={setActiveIndex}
                            aspect="video"
                            spacing={71}
                            images={[
                                { light: '/uilight.webp', dark: '/ui.webp' },
                                { light: '/themeslight.webp', dark: '/themes.webp' },
                                { light: '/hudlight.webp', dark: '/hud.webp' },
                                { light: '/settingslight.webp', dark: '/settings.webp' },
                                { light: '/hostinglight.webp', dark: '/hosting.webp' },
                            ]}
                        />
                        <div className="relative h-27 md:flex hidden flex-row justify-between max-w-5xl w-full mx-auto gap-4 px-8">
                            <div className="relative flex flex-col justify-between items-start">
                                <Rolling activeIndex={activeIndex} className="absolute top-0" delay={0.2}>
                                    {['Sleek', 'Various', 'Extensive', 'Unified', 'Seamless'].map((title) => (
                                        <p key={title} className="font-light text-4.5xl whitespace-nowrap">
                                            {title}
                                        </p>
                                    ))}
                                </Rolling>
                                <Rolling activeIndex={activeIndex} className="absolute bottom-0" delay={0.3}>
                                    {['User Interface', 'UI Themes', 'HUD Options', 'Mod Settings', 'World Hosting'].map((title) => (
                                        <p key={title} className="font-medium text-4.5xl whitespace-nowrap">
                                            {title}
                                        </p>
                                    ))}
                                </Rolling>
                            </div>
                            <Rolling activeIndex={activeIndex} className="max-w-md absolute right-0" delay={0.3}>
                                {[
                                    'OneClient features a clean and sleek user interface, meticulously designed by our in-house design team. Optimized for looking good without sacrificing ease of use.',
                                    'OneClient features various themes and customization options, allowing you to personalize the UI to your liking. Change the colors and UI styles to match your preferences.',
                                    'OneClient features extensive HUD options, providing you with all the information you need at a glance. Customize the HUD to show the information you want, where you want it.',
                                    'OneClient features unified mod settings, allowing you to configure all your mods in one place. No more searching through multiple configuration menus.',
                                    'OneClient features seamless world hosting, enabling you to spin up a server in seconds. Host your own world and play with your friends without any hassle.',
                                ].map((description) => (
                                    <p key={description} className="font-light text-lg text-white/75 light:text-black/75 text-left">
                                        {description}
                                    </p>
                                ))}
                            </Rolling>
                        </div>
                    </div>
                </div>
            </section>
            <section id="mods" className="relative">
                <div className="justify-center items-center flex flex-col sm:gap-10 gap-6">
                    <div className="flex flex-col gap-10 px-4">
                        <h1 className="sm:text-5xl text-4xl font-light max-w-3xl text-center pt-36">
                            The Latest & Greatest <span className="font-medium">Mods</span>
                        </h1>
                        <p className="sm:text-lg text-base font-light max-w-3xl text-center">
                            We constantly research and look out for the best and newest performance mods. You can even drop in your own mods via Modrinth or CurseForge, and configure everything seamlessly right inside the in game UI, thanks to
                            OneConfig.
                        </p>
                    </div>
                    <div className="w-full flex flex-col mt-10">
                        <Marquee speed={70}>
                            <div className="flex flex-row gap-5 ml-5 mb-8">
                                {Route.useLoaderData().mods.arr1.map((mod: any, index: number) => (
                                    <ModCard key={index} on={mod.on} icon={<img src={mod.icon} alt={mod.name} className="w-12.5 h-12.5 rounded-[7px]" />} label={mod.name} />
                                ))}
                            </div>
                        </Marquee>
                        <Marquee dir="right" speed={70}>
                            <div className="flex flex-row gap-5 ml-5 mb-8">
                                {Route.useLoaderData().mods.arr2.map((mod: any, index: number) => (
                                    <ModCard key={index} on={mod.on} icon={<img src={mod.icon} alt={mod.name} className="w-12.5 h-12.5 rounded-[7px]" />} label={mod.name} />
                                ))}
                            </div>
                        </Marquee>
                    </div>
                    <div className="flex lg:flex-row flex-col lg:gap-12 gap-4 px-4 mt-8 max-w-6xl w-full">
                        <InfoCard
                            icon={<LightningIcon className="h-6 w-6" />}
                            delay={0.1}
                            label="Always Ahead"
                            description="We talk to leading figures in the modding community and mod creators to ensure we have the best and most up to date mods already bundled in."
                        />
                        <InfoCard
                            icon={<SettingsIcon className="h-6 w-6" />}
                            delay={0.2}
                            label="Unified Configuration"
                            description="Thanks to OneConfig, OneClient is able to provide the best unified configuration experience for all of our bundled mods and the majority of your own mods."
                        />
                        <InfoCard
                            icon={<ChecklistIcon className="h-6 w-6" />}
                            delay={0.3}
                            label="Custom Selection"
                            description="Select the mods you need and leave out the ones you don't. Drop in your own mods from your favorite mod providers to match your needs and preferences."
                        />
                    </div>
                </div>
            </section>
            <section id="performance" className="relative">
                <div className="justify-center items-center flex flex-col px-4 sm:gap-10 gap-6">
                    <h1 className="sm:text-5xl text-4xl font-light max-w-3xl text-center pt-36">
                        Simply Insane <span className="font-medium">Performance</span>
                    </h1>
                    <p className="sm:text-lg text-base font-light max-w-3xl text-center">
                        We aim to provide the best performance for systems of all kinds and specifications. To do so we actively benchmark with the community and use that information to better optimize our client for all users.
                    </p>
                    <div className="flex flex-col sm:gap-10 gap-6 max-w-6xl w-full">
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-row min-[470px]:gap-10 gap-5 items-center mx-auto justify-center">
                                <div className="flex flex-col gap-2 items-center">
                                    <Icon className="min-[470px]:h-32 min-[470px]:w-32 h-24 w-24" />
                                    <p className="min-[470px]:text-2xl text-xl whitespace-nowrap font-bold">~910 FPS</p>
                                </div>
                                <p className="min-[470px]:text-4xl text-2xl font-bold">VS</p>
                                <div className="flex flex-col min-[470px]:w-32 w-24 gap-2 items-center">
                                    <Rolling autoScroll className="min-[470px]:h-32 min-[470px]:w-32 h-24 w-24">
                                        <img src="/lunarlogo.png" alt="" className="min-[470px]:h-32 min-[470px]:w-32 h-24 w-24" />
                                        <img src="/dawnlogo.png" alt="" className="min-[470px]:h-32 min-[470px]:w-32 h-24 w-24" />
                                        <img src="/faboptlogo.png" alt="" className="min-[470px]:h-32 min-[470px]:w-32 h-24 w-24" />
                                    </Rolling>
                                    <Rolling autoScroll className="h-8 w-32 text-center" delay={0.4}>
                                        {[480, 280, 620].map((fps) => (
                                            <motion.p key={fps} animate={{ color: '#FF4242', transition: { delay: 2, duration: 0.5, ease: [0.39, 0.21, 0.12, 0.96] } }} className="min-[470px]:text-2xl text-xl font-bold whitespace-nowrap">
                                                ~<CountUp to={fps} duration={3} /> FPS
                                            </motion.p>
                                        ))}
                                    </Rolling>
                                </div>
                            </div>
                            <p className="text-sm font-light text-white/60 light:text-black/60 text-center animate-enter" style={{ animationDelay: '0.6s' }}>
                                Benchmark above featured in{' '}
                                <a
                                    href={'https://www.youtube.com/watch?v=19paxOVRxZk'}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-white/90 light:text-black/90 underline decoration-white/30 light:decoration-black/30 hover:decoration-white light:hover:decoration-black underline-offset-4 duration-300"
                                >
                                    this video
                                </a>
                                {' '}and{' '}
                                <a
                                    href={'https://www.youtube.com/watch?v=4lNnAPh1c6s'}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-white/90 light:text-black/90 underline decoration-white/30 light:decoration-black/30 hover:decoration-white light:hover:decoration-black underline-offset-4 duration-300"
                                >
                                    this video
                                </a>
                                , all benchmarks conducted in Sept 2026.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
                            <StatCard reviewer="Shiny" pfp="/reviewers/shiny.png" fps={800} oldFps={530} oldIcon="/faboptlogo.png" cpu="AMD Ryzen 7 2700X" gpu="AMD Radeon RX 580" ram="32 GB" />
                            <StatCard reviewer="vx1zuro" pfp="/reviewers/vx1zuro.png" fps={280} oldFps={200} oldIcon="/lunarlogo.png" cpu="Intel Core Ultra 7 155H" gpu="Integrated" ram="16 GB" />
                            <StatCard reviewer="oiupoyt" pfp="/reviewers/oiupoyt.png" fps={230} oldFps={100} oldIcon="/lunarlogo.png" cpu="AMD Ryzen 5 3500U" gpu="AMD Radeon Vega 8" ram="8 GB" />
                            <StatCard reviewer="malt" pfp="/reviewers/default.png" fps={200} oldFps={60} oldIcon="/faboptlogo.png" cpu="Intel Core i5-7300U" gpu="Integrated" ram="8 GB" />
                            <StatCard reviewer="KumiLuvs" pfp="/reviewers/KumiLuvs.png" fps={220} oldFps={170} oldIcon="/norisklogo.png" cpu="AMD Athlon 3000G" gpu="NVIDIA GTX 1050 Ti" ram="16 GB" />
                            <StatCard reviewer="firecraftr" pfp="/reviewers/firecraftr.png" fps={90} oldFps={30} oldIcon="/lunarlogo.png" cpu="Intel Core i3-10110U" gpu="Integrated" ram="12 GB" />
                            <StatCard reviewer="MichealBobek" pfp="/reviewers/MichealBobek.png" fps={400} oldFps={200} oldIcon="/dawnlogo.png" cpu="AMD Ryzen 5 5600X" gpu="NVIDIA RTX 4060 Ti" ram="16 GB" />
                            <StatCard reviewer="unfath." pfp="/reviewers/unfath.png" fps={190} oldFps={100} oldIcon="/faboptlogo.png" cpu="Apple M1" gpu="Integrated" ram="16 GB" />
                            <StatCard reviewer="baboswaka" pfp="/reviewers/baboswaka.png" fps={210} oldFps={90} oldIcon="/lunarlogo.png" cpu="Intel Core i7-1355U" gpu="Intel Iris Xe Graphics" ram="16 GB" />
                        </div>
                    </div>
                </div>
            </section>
            <section id="launcher" className="relative">
                <div className="justify-center items-center flex flex-col px-4 sm:gap-10 gap-6">
                    <h1 className="sm:text-5xl text-4xl font-light max-w-3xl text-center pt-36">
                        The Perfect <span className="font-medium">Launcher</span>
                    </h1>
                    <p className="sm:text-lg text-base font-light max-w-3xl text-center">
                        With no unnecessary bloat, OneClient's launcher provides the smoothest experience for managing your Minecraft mods. Install all your mods in one click and immediately get into the game.
                    </p>
                    <MediaCarousel
                        className="mt-8"
                        aspect="3:2"
                        spacing={76}
                        images={[
                            { light: '/launcher1.webp', dark: '/launcher1.webp' },
                            { light: '/launcher2.webp', dark: '/launcher2.webp' },
                            { light: '/launcher3.webp', dark: '/launcher3.webp' },
                            { light: '/launcher4.webp', dark: '/launcher4.webp' },
                        ]}
                    />
                    <div className="flex lg:flex-row flex-col lg:gap-12 gap-4 mt-8 max-w-6xl w-full">
                        <InfoCard
                            icon={<ClickIcon className="h-6 w-6" />}
                            delay={0.1}
                            label="One Click Install"
                            description="Unlike using Fabric normally, OneClient installs all the mods you need in one click. No need to search Curseforge & Modrinth all the time, we've got you covered."
                        />
                        <InfoCard
                            icon={<UIIcon className="h-6 w-6" />}
                            delay={0.2}
                            label="Native App"
                            description="OneClient's launcher is a native desktop app built for performance while other client's launchers are built on resource heavy web based technologies."
                        />
                        <InfoCard
                            icon={<SmileIcon className="h-6 w-6" />}
                            delay={0.3}
                            label="Bloat-Free"
                            description="The launcher will never have unnecessary bloat. The goal will always to bring the best experience to our users with the features people want."
                        />
                    </div>
                </div>
            </section>
            <section id="cosmetics" className="relative">
                <div className="justify-center items-center flex flex-col px-4 sm:gap-10 gap-6">
                    <h1 className="sm:text-5xl text-4xl font-light max-w-3xl text-center pt-36">
                        Flashy <span className="font-medium">Cosmetics</span>
                    </h1>
                    <p className="sm:text-lg text-base font-light max-w-3xl text-center">
                        Show your drip with our custom designed cosmetics. We work with 3D designers and Minecraft cosmetic creators to deliver the coolest designs. Your cosmetics will be visible to all other OneClient users, and it's a great way to
                        support open source modding!
                    </p>
                    <LinkButton
                        icon={<BagIcon className="sm:w-6 sm:h-6 w-5 h-5 text-white" />}
                        label="Check Out the Store!"
                        color="blue"
                        className="sm:py-1.5 py-1 px-2 sm:w-fit w-full"
                        labelClassName="sm:text-lg! text-base!"
                        href="https://store.polyfrost.org"
                    />
                    <img src="/cosmeticman.webp" alt="Cosmetics man" className="max-h-168 max-w-full w-auto" />
                    <div className="flex lg:flex-row flex-col lg:gap-12 gap-4 mt-8 max-w-6xl w-full">
                        <InfoCard
                            icon={<StarIcon className="h-6 w-6" />}
                            delay={0.1}
                            label="Great Designs"
                            description="We work with talented 3D designers to bring you the most visually appealing cosmetics. We aim to compete with the competition and provide the best designs."
                        />
                        <InfoCard
                            icon={<ColorIcon className="h-6 w-6" />}
                            delay={0.2}
                            label="Thematic Collections"
                            description="Our cosmetics are organized into thematic collections, making it easy to find items that match your style. Create a special look for any time of the year!"
                        />
                    </div>
                </div>
            </section>
            <section className="relative z-10">
                <div className="px-4">
                    <div className="bg-primary/50 light:bg-primary-light/50 relative flex my-30 max-w-6xl w-full mx-auto rounded-xl border border-white/10 light:border-white/15 backdrop-blur-[32px] shadow-[0px_6px_15px_0px_rgba(0,0,0,0.15)] light:shadow-[0px_6px_15px_0px_rgba(0,0,0,0.10)]">
                        <div className="flex flex-col sm:p-6 p-4 sm:gap-6 gap-4 z-20">
                            <div className="flex flex-row items-center gap-6">
                                <LightningIcon className="h-10 w-10" />
                                <h1 className="sm:text-4xl text-3xl font-light">
                                    Dont Trust Us? <span className="font-normal">Read The Code...</span>
                                </h1>
                            </div>
                            <p className="sm:text-xl text-base font-light text-white/75 light:text-black/75 max-w-2xl w-full">
                                Polyfrost has not had a single private repository since January 2026, and it never will. Can your favorite client say that?
                            </p>
                            <div className="flex sm:flex-row flex-col sm:gap-4 gap-2 items-center sm:w-fit w-full">
                                <DownloadDropdown {...Route.useLoaderData().downloads} className="sm:py-1.5 py-1 px-2 sm:w-fit w-full" labelClassName="sm:text-lg! text-base!" color="blue" />
                                <LinkButton
                                    icon={<GitHubIcon className="sm:w-6 sm:h-6 w-5 h-5" />}
                                    label="View on GitHub"
                                    color="primary"
                                    className="sm:py-1.5 py-1 px-2 sm:w-fit w-full"
                                    labelClassName="sm:text-lg! text-base!"
                                    href="https://github.com/Polyfrost/OneLauncher"
                                    delay={0.4}
                                />
                            </div>
                        </div>
                        <div className="absolute inset-0 overflow-hidden rounded-xl pointer-events-none">
                            <div className="absolute top-0 right-0 flex">
                                <div className="absolute bg-linear-to-r from-[#1a2937] light:from-[#ccdaf8] to-transparent w-120 h-120 z-10" />
                                <img className="max-w-120 sm:brightness-100 brightness-50" src="/code.webp" alt="Code screenshot" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
