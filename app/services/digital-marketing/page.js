import Link from "next/link";

export default function digitalMarketing(){
    return (
        <>
            <h1>Digital Marketing Services</h1>
            <Link href="/services/app-dev">App Development</Link>
            <Link href="/services/web-dev">web Development</Link>
            <Link href="/services/seo">seo</Link>        
        </>
    )
}