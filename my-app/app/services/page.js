import Link from "next/link";

export default function servicePage(){
    return (
        <>
            <h1>Service Page</h1>
            <Link href="">web development</Link>
            <Link href="">app development</Link>
            <Link href="">SEO</Link>
            <Link href="">digital marketing</Link>

            <Link href="/about">go to about</Link>
        </>
    )
}