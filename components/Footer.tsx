import React from 'react'
import MagicButton from './ui/MagicButton'
import { FaLocationArrow } from 'react-icons/fa'
import { socialMedia } from '@/data'

const Footer = () => {
  return (
    <footer className='w-full pt-20 pb-10' id='contact'>
        <div className='w-full absolute left-0 -bottom-72
        min-h-96'>
            <img
             src="/footer-grid.svg"
             alt="grid"
             className='w-full h-full opacity-80'
             />
        </div>
        <div className='flex flex-col items-center'>
            <h1 className='heading lg:max-w-[45vw] text-center text-[40px] md:text-6xl 
            lg:text-6xl capitalize font-bold'>
                Prêt à faire <span className='text-purple-300'>décoller</span> votre présence digitale
                ?
            </h1>
            <p className='text-white-200 md:mt-10 my-5 text-center'>Contactez moi sans hésitez pour nous puissons discuter et trouver 
                des solutions pour atteindre vos objectifs</p>
            <a href='mailto:abacar1108@gmail.com'>
                <MagicButton
                 title='Contactez moi'
                 icon={<FaLocationArrow/>}
                 position='right'
                />
            </a>
        </div>
        <div className='flex mt-16 md:flex-row flex-col justify-between
        items-center'>
            <p className='md:text-base text-sm md:font-normal font-light'>Copyright © 2025 Ababacar Faye</p>
            <div className='flex items-center md:gap-3 gap-6'>
                {socialMedia.map((profile) =>(
                    <div key={profile.id} className="w-10 h-10 cursor-pointer flex
                    justify-center items-center backdrop-filter
                    backdrop-blur-lg saturate-100 bg-opacity-75 rounded-lg border border-black-300 bg-black-200">
                        <img src={profile.img} alt={profile.id} 
                        width={20} height={20}/>
                    </div>
                ))}
            </div>
        </div>
        </footer>
  )
}

export default Footer