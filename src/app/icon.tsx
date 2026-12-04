import { ImageResponse } from 'next/og'
 
export const runtime = 'edge'
 
export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'
 
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 24,
          background: '#0f1b2d',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          borderRadius: '20%',
          border: '1px solid #2a3d5a',
        }}
      >
        <div style={{
          width: '14px',
          height: '14px',
          background: '#ffd23f',
          borderRadius: '50%',
          boxShadow: '0 0 10px #ffd23f',
        }} />
      </div>
    ),
    {
      ...size,
    }
  )
}
