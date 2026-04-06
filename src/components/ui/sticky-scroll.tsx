'use client';
import { ReactLenis } from 'lenis/react';
import React, { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { Footer } from '../Footer';

export const StickyScroll = forwardRef<HTMLElement>((props, ref) => {
  return (
    <ReactLenis root>
      <main className='bg-transparent' ref={ref} id="gallery">
        <div className='wrapper'>
          <section className='text-foreground h-screen w-full bg-transparent grid place-content-center sticky top-0'>
            <div className='absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'></div>

            <h1 className='2xl:text-7xl text-5xl px-8 font-semibold text-center tracking-tight leading-[120%]'>
              Real-World Impact
              <br />
              See how volunteers change lives <br />
              Scroll down! 👇
            </h1>
          </section>
        </div>

        <section className='text-foreground w-full bg-transparent'>
          <div className='grid grid-cols-12 gap-2'>
            <div className='grid gap-2 col-span-4'>
              <figure className='w-full'>
                <img
                  src='https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=500&auto=format&fit=crop'
                  alt='Children receiving aid'
                  referrerPolicy="no-referrer"
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=500&auto=format&fit=crop'
                  alt='Volunteers working together'
                  referrerPolicy="no-referrer"
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=500&auto=format&fit=crop'
                  alt='Education and books'
                  referrerPolicy="no-referrer"
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='https://images.unsplash.com/photo-1593113598332-cd288d649433?w=500&auto=format&fit=crop'
                  alt='Community support'
                  referrerPolicy="no-referrer"
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&auto=format&fit=crop'
                  alt='Medical assistance'
                  referrerPolicy="no-referrer"
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
            </div>
            <div className='sticky top-0 h-screen w-full col-span-4 gap-2 grid grid-rows-3'>
              <figure className='w-full h-full'>
                <img
                  src='https://images.unsplash.com/photo-1504159506876-f8338247a14a?w=500&auto=format&fit=crop'
                  alt='Building shelters'
                  referrerPolicy="no-referrer"
                  className='transition-all duration-300 h-full w-full align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full h-full'>
                <img
                  src='https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=500&auto=format&fit=crop'
                  alt='Elderly care'
                  referrerPolicy="no-referrer"
                  className='transition-all duration-300 h-full w-full align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full h-full'>
                <img
                  src='https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&auto=format&fit=crop'
                  alt='Environmental protection'
                  referrerPolicy="no-referrer"
                  className='transition-all duration-300 h-full w-full align-bottom object-cover rounded-md'
                />
              </figure>
            </div>
            <div className='grid gap-2 col-span-4'>
              <figure className='w-full'>
                <img
                  src='https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=500&auto=format&fit=crop'
                  alt='Disaster relief'
                  referrerPolicy="no-referrer"
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='https://images.unsplash.com/photo-1548191265-cc70d3d45ba1?w=500&auto=format&fit=crop'
                  alt='Animal welfare'
                  referrerPolicy="no-referrer"
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='https://images.unsplash.com/photo-1538300342682-cf57afb97285?w=500&auto=format&fit=crop'
                  alt='Clean water initiative'
                  referrerPolicy="no-referrer"
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=500&auto=format&fit=crop'
                  alt='Mentoring youth'
                  referrerPolicy="no-referrer"
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
              <figure className='w-full'>
                <img
                  src='https://images.unsplash.com/photo-1529390079861-591de354faf5?w=500&auto=format&fit=crop'
                  alt='Global impact'
                  referrerPolicy="no-referrer"
                  className='transition-all duration-300 w-full h-96 align-bottom object-cover rounded-md'
                />
              </figure>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </ReactLenis>
  );
});

StickyScroll.displayName = 'StickyScroll';
