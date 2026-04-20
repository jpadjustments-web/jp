import { ImageResponse } from 'next/og'
 
// Route segment config
export const runtime = 'edge'
 
// Image metadata
export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'
 
// Image generation
export default function Icon() {
  return new ImageResponse(
    (
      // ImageResponse JSX element
      <div
        style={{
          fontSize: 20,
          background: '#0284c7', // Matches the 'ocean' theme color
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 900,
          borderRadius: 8,
          fontFamily: 'monospace',
          border: '2px solid #0c4a6e'
        }}
      >
        JP
      </div>
    ),
    // ImageResponse options
    {
      ...size,
    }
  )
}
