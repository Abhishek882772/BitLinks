import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
   <main>
    <div className="grid grid-cols-2 h-[50vh] bg-purple-200">
      <div className="flex flex-col gap-4 items-center justify-center ">
        <p className="flex font-bold text-3xl gap-2">
          BitLinks, The Best URL Shortener <Image
          src={"/favicon.ico"}
          alt="Link Image"
          width={40}
          height={10}
        />
        </p>
        <p className="font-bold text-sm px-20">
          The most reliable and user-friendly link shortening service on the web.It is the most simple and easy way to shorten your long URLs and share them with others.
          Since most of the links are long and ugly, BitLinks helps you to shorten them and make them look better. Other websites asks you to login and sign up but BitLinks is completely free and does not require any sign up.
        </p>
        <div className='flex gap-3'>
                    <Link href="/shorten"><button className='bg-purple-900 p-3 text-white shadow-lg rounded-lg font-bold py-1'>Try Now</button></Link>
                    <Link href="/github"><button className='bg-purple-900 p-3 text-white shadow-lg rounded-lg font-bold py-1'>Github</button></Link>
                </div>
      </div>
      <div className="relative">
        <Image className="mix-blend-luminosity" alt="images" src={"/office.webp"} fill="true"/>
      </div>

    </div>
   </main>
  );
}
