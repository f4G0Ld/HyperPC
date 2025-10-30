import Image from "next/image"
import { Header } from "./header"

export default function Home () {
  return (
    <div className="flex flex-col justify-center items-center bg-[#1A1A1D] h-full px-4 py-2 lg:py-0 lg:px-0" >
      <div className="max-w-7xl w-full z-40">
      <Header />
      </div>
      <div className="relative flex flex-col justify-baseline items-center max-w-[1920px] max-h-[1080px] w-full h-full font-[inter]">
        <p className="absolute text-[125px] sm:text-[250px] md:text-[300px] lg-text[360px] xl:text-[400px] 2xl:text-[600px] 2xl:bottom-1/6 top-7 sm:top-0 text-transparent bg-clip-text bg-linear-[45deg] from-[#A1A1AA] to-[#FAFAFA] opacity-40 font-semibold  select-none ">HERO</p>
        <Image className="absolute left-1/2 -translate-x-1/2 bottom-0 w-full z-10 pointer-events-none select-none hidden sm:block"
        src='/background.svg'
        alt='!'
        width={1920}
        height={1080}
        />
        <div className="relative z-20 mt-0 sm:mt-12 ">
          <Image className="flex pb-6 z-10 select-none mt-21 sm:mt-0 w-87.5 h-87.5 sm:w-auto sm:h-auto"
          src='/computer.png'
          alt='!'
          width={600}
          height={600}
          />
          <Image className="absolute -translate-y-1/1 -bottom-50 sm:-bottom-95 select-none"
          src='/desktopshadow.png'
          alt='!'
          width={600}
          height={300}
          />
          {/* <Image className="absolute bottom-8 -z-10 sm:hidden"
          src='/mobileshadow.png'
          alt='!'
          width={375}
          height={210}
          /> */}
        </div>
        <div className="flex flex-col font-main items-center z-30 gap-4">
          <div className="flex gap-4 justify-center font-semibold text-[24px]">
            <p className="text-[#B91C1C]">HERO</p>
            <p className="cursor-pointer">CREATOR</p>
          </div>
          <div className="flex flex-col text-center max-w-[620px] gap-2 ">
            <p className="text-[32px] sm:text-[64px] font-semibold">HYPERPC HERO</p>
            <p className="text-14px sm:text-[16px] font-medium text-[#4E4E50]">Инструмент, созданный для тех, кто идёт только вперёд. MONOLITH дарит энергию и мощь, чтобы достигать невозможного.</p>
          </div>
          <div className="flex justify-center w-full mt-2 mb-12">
            <button className="flex text-center bg-[#B91C1C] py-2.5 px-5 rounded-[50px] max-w-[320px] w-full justify-center gap-2 cursor-pointer active:bg-[#661111] transition-all duration-200 ease-in-out">
              <p className="text-[14px] font-medium select-none">Вызов принят</p>
              <Image className="select-none"
              src='/secondlogowhite.svg'
              alt='!'
              width={16}
              height={16}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}