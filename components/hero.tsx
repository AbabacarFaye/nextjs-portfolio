import React from 'react'
import { Spotlight } from './ui/Spotlight'
import { GridBackgroundDemo } from './ui/GridBackground'
import { TextGenerateEffect } from './ui/TextGenerateEffect'
import MagicButton from './ui/MagicButton'
import { FaLocationArrow } from 'react-icons/fa'

const Hero = () => {
  return (
    <div className='pb-20 pt-36' id='accueil'>
        <div>
            <Spotlight className='-top-40 -left-10
            md:-left-32 md:-top-20 h-screen' fill='white'/>
            <Spotlight className='top-10 left-full
            w-[50vw] h-[80vh]' fill='white'/>
            <Spotlight className='top-28 left-80
            w-[50vw] h-[80vh]' fill='purple-300'/>
        </div>
        <div>
            <GridBackgroundDemo/>
        </div>
        <div className=' relative flex justify-center items-center my-20
        z-10'>
            <div className=' relative  max-w-[89vw] md:max-w-2xl 
            lg:max-w-[60vw] flex flex-col items-center justify-center'>
                <h2 className='text-center text-blue-100 uppercase
                 tracking-widest  text-xs '>
                    Code. Create. Connect. From Senegal to the Cloud.</h2>
                <TextGenerateEffect 
                className='text-center text-[40px] md:text-6xl 
                lg:text-6xl capitalize'
                words='Transformer vos idées en une expérience utilisateur sans faille '/>
                <p className='text-center md:tracking-wider mb-4 text-sm
                md:text-base lg:text-base'>
                    Bonjour, je suis Ababacar Faye un software engineer vivant
                    au Sénégal</p>
                <MagicButton
                title='Mon travail'
                icon={<FaLocationArrow/>}
                position='right'
                otherClasses='w-fit'/>
                

            </div>
        </div>
    </div>
  )
}

export default Hero