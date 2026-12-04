import { ImageResponse } from 'next/og'
 
export const runtime = 'edge'
 
export const size = {
  width: 180,
  height: 180,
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
          borderRadius: '22%',
          border: '4px solid #2a3d5a',
        }}
      >
        <div style={{
          width: '80px',
          height: '80px',
          background: '#ffd23f',
          borderRadius: '50%',
          boxShadow: '0 0 40px #ffd23f',
        }} />
      </div>
    ),
    {
      ...size,
    }
  )
}
