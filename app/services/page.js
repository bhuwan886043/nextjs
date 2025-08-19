import Link from "next/link";

export default function servicePage(){
    return (
        <>
            <h1>Service Page</h1>
            <Link href="/about">go to about</Link>
            <br />
            <Link href="/services/app-dev">App Development</Link><br />
            <Link href="/services/web-dev">web Development</Link><br />
            <Link href="/services/seo">SEO Services</Link><br />
            <Link href="/services/digital-marketing">Digital Marketing</Link>
        </>
    )
}