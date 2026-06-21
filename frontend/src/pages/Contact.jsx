import React from 'react'
import Title from '../components/Title'

const Contact = () => {
  return (
    <div>

      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1={'CONTACT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-10 mb-28'>

        {/* Left - Dark music themed image */}
        <div style={{
          flex: 1,
          background: '#0a0a0a',
          borderRadius: '12px',
          padding: '3rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '400px'
        }}>
          <p style={{ color: '#e91e8c', fontSize: '48px', margin: 0 }}>♪</p>
          <h2 style={{ color: '#fff', fontSize: '32px', fontWeight: 700, letterSpacing: '6px', margin: '16px 0 8px' }}>LYRIQ</h2>
          <div style={{ display: 'flex', gap: '4px', alignItems: 'flex-end', marginBottom: '24px' }}>
            {[18, 24, 16, 28, 20, 25, 14, 30, 22, 18, 26, 20].map((h, i) => (
              <div key={i} style={{ width: '5px', height: `${h}px`, background: i % 3 === 0 ? '#555' : '#e91e8c', borderRadius: '2px' }} />
            ))}
          </div>
          <p style={{ color: '#666', fontSize: '11px', letterSpacing: '4px' }}>WEAR THE MUSIC</p>
        </div>

        {/* Right - Contact info */}
        <div className='flex flex-col justify-center gap-6' style={{ flex: 1 }}>

          <div style={{ borderLeft: '3px solid #e91e8c', paddingLeft: '16px' }}>
            <p style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>Our Store</p>
            <p className='text-gray-500'>123 Music Lane, Indore<br />Madhya Pradesh, India</p>
          </div>

          <div style={{ borderLeft: '3px solid #e91e8c', paddingLeft: '16px' }}>
          <p className='text-gray-500'>Email: teamlyriq@gmail.com</p>
          </div>
        </div>
      </div>


    </div>
  )
}

export default Contact
