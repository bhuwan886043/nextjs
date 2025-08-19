import Link from "next/link";

export default function webDev(){
    return (
        <>
            <h1>Web Development Services</h1>
            <Link href="/services/app-dev">App Development</Link>
            <Link href="/services/seo">SEO Services</Link>
            <Link href="/services/digital-marketing">Digital Marketing</Link>

            <Link href="/about">Go to About</Link>
        </>
    )
}
