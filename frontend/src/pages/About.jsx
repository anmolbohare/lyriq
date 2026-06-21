import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>

      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <h2>We don't just sell clothes</h2>
          <p> We sell the music you live by.
Lyriq was born from a simple idea — music changes how we feel, and what we wear should reflect that. Every song has a moment. Every lyric has a memory. We put that on fabric.

From Eminem to Divine, from hip-hop to Bollywood rap — we bring the words that move you onto clothing that speaks before you do.</p>
          
      </div>
      </div>

     <div className='mt-20'>
        <div className='text-center mb-10'>
          <Title text1={'WHY'} text2={'CHOOSE US'} />
        </div>
        <div className='flex flex-col md:flex-row gap-6'>
          <div style={{ flex: 1, border: '1px solid #eee', padding: '2rem', borderRadius: '4px' }}>
            <p style={{ fontSize: '20px', marginBottom: '8px' }}>🎵</p>
            <p style={{ fontWeight: 500, marginBottom: '8px' }}>Music First</p>
            <p style={{ fontSize: '14px', color: '#888', lineHeight: 1.7 }}>Every design starts with a song. We pick lyrics that mean something — words that people actually feel.</p>
          </div>
          <div style={{ flex: 1, border: '1px solid #eee', padding: '2rem', borderRadius: '4px' }}>
            <p style={{ fontSize: '20px', marginBottom: '8px' }}>👕</p>
            <p style={{ fontWeight: 500, marginBottom: '8px' }}>Premium Quality</p>
            <p style={{ fontSize: '14px', color: '#888', lineHeight: 1.7 }}>100% pure cotton. Comfortable fit. Prints that last. We don't compromise on what touches your skin.</p>
          </div>
          <div style={{ flex: 1, border: '1px solid #eee', padding: '2rem', borderRadius: '4px' }}>
            <p style={{ fontSize: '20px', marginBottom: '8px' }}>🚀</p>
            <p style={{ fontWeight: 500, marginBottom: '8px' }}>Fast Delivery</p>
            <p style={{ fontSize: '14px', color: '#888', lineHeight: 1.7 }}>Order today, wear it to the concert. We ship fast so you never miss the moment.</p>
          </div>
        </div>
      </div>

    </div>

    

    
  )
}

export default About