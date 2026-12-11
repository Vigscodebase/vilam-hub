import Image from "next/image";
import Link from 'next/link';

export default function Home() {
    return (
        <header className="bg-deep-sea-green h-14 flex justify-between  items-center">
            <figure>
                <Link href="/">
                    <Image
                        className="dark:invert"
                        src="/vilam_hub_logo.webp"
                        alt="Vilam Hub logo"
                        width={100}
                        height={20}
                        priority
                    />
                </Link>
            </figure>
            <nav>
                <ul className="flex gap-8">
                    <li className="text-color-wild-sand"><Link prefetch={true} href="/">Home</Link></li>
                    <li className="text-color-wild-sand"><Link prefetch={true} href="/">AI/ML</Link></li>
                    <li className="text-color-wild-sand"><Link prefetch={true} href="/">Cybersecurity</Link></li>
                    <li className="text-color-wild-sand"><Link prefetch={true} href="/">Cloud Devops</Link></li>
                    <li className="text-color-wild-sand"><Link prefetch={true} href="/">Web</Link></li>
                    <li className="text-color-wild-sand"><Link prefetch={true} href="/">Iot</Link></li>
                    <li className="text-color-wild-sand"><Link prefetch={true} href="/">Quantum/Hardware</Link></li>
                </ul>
            </nav>
            <Link className="text-color-wild-sand" prefetch={false} href="#newsletter">Subscribe</Link>
        </header>
    );
}