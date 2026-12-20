import { ImageResponse } from "next/og";

export const size = { width: 128, height: 128 };
export const contentType = "image/png";

export default async function Icon() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", backgroundColor: "#fff" }}>
      <svg width="128" height="128" viewBox="0 0 128 128">
        <path fill="#a32220" d="M12 54Q54 -5 101 9Q128 18 112 55Q120 12 82 15Q46 16 12 54Z"/>
        <path fill="#a32220" d="M38 54h14v13H38zM58 41h14v40H58zM78 27h14v38H78z"/>
        <path fill="#171717" d="M5 94L21 59Q51 63 64 93Q79 63 107 59L123 94Q93 85 64 106Q36 85 5 94Z"/>
        <path fill="#a32220" d="M4 100Q35 93 64 111Q94 93 124 100L127 110Q94 104 64 122Q33 104 1 110Z"/>
      </svg>
    </div>,
    size,
  );
}
