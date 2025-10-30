'use client'

import { ChartColumn, UserStar } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { AiOutlineMenu } from "react-icons/ai"
import { IoCartOutline, IoPersonOutline } from "react-icons/io5"
import { SlArrowRight } from "react-icons/sl"
import { TiLocationArrowOutline } from "react-icons/ti"

const nav = [
    {label: 'Игровые компьютеры'},
    {label: 'MONOLITH'},
    {label: 'HYPERPC HERO'}

]

const buttons = [
    {label: 'Игровые ПК'},
    {label: 'Рабочие станции'},
    {label: 'Ноутбуки'},
    {label: 'Серверы'},
    {label: 'Каталог'},
    {label: 'Услуги'},
    {label: 'Поддержка'},
    {label: 'Компания'}
] 


export function Header () {
    const [active, setActive] = useState ('Игровые ПК')

    return (
        <div className="flex flex-col font-[Roboto] text-[#F5F5F5]">
            <div className="flex flex-col gap-2 py-2 md:px-10">
                <div className="flex justify-between text-[#828282] text-[14px]">
                    <div className="flex gap-2 items-center">
                        <TiLocationArrowOutline className="h-3 w-2.75" />
                        <p>Москва</p>
                    </div>
                    <p>+7 (495) 120-35-20</p>
                </div>
                <div className="flex justify-between">
                    <div className="flex gap-9">
                        <Image className="select-none"
                        src='/logohpc.svg'
                        alt='!'
                        width={122}
                        height={16}
                        />
                        <div className="text-[14px] gap-6 hidden lg:flex">
                            {buttons.map((btn) => {
                                const activeid = btn.label === active
                                return (
                                    <p onClick={() => setActive(btn.label)} className={`${activeid ? 'text-[#C0FF01]' : ''} hover:opacity-80 transition-all duration-100 ease-in-out cursor-pointer`} key={btn.label}>{btn.label}</p>
                                )
                            })}
                        </div>
                    </div>
                    <div className="flex gap-6 items-center">
                        <ChartColumn className="size-4 hidden sm:block active:text-[#C0FF01] transition-all duration-150 ease-in-out cursor-pointer" />
                        <IoCartOutline className="h-4 w-5 hidden sm:block active:text-[#C0FF01] transition-all duration-150 ease-in-out cursor-pointer" />
                        <IoPersonOutline className="size-5 sm:size-4 active:text-[#C0FF01] transition-all duration-150 ease-in-out cursor-pointer" />
                        <AiOutlineMenu className="size-4 sm:hidden active:text-[#C0FF01] transition-all duration-150 ease-in-out"/>
                    </div>
                </div>
            </div>
            <div className="flex py-4 sm:py-6 md:px-10">
                <Image className="mr-2 sm:mr-0"
                src='/secondlogo.svg'
                alt='!'
                width={18}
                height={20}
                />
                <div className="text-[14px] flex overflow-x-auto font-medium text-[#9C9C9C] ">
                    {nav.map((nav) => (
                        <div className='flex items-center hover:text-[#C0FF01] transition-all duration-200 ease-in-out' key={nav.label}>
                            <SlArrowRight className="mx-4"/>
                            <p className="text-nowrap cursor-pointer">{nav.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}