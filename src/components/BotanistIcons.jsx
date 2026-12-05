
export function HomeIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none">
      <path d="M3 14.5L16 4L29 14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6.5 12.5V28H25.5V12.5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M13 28V19H19V28" stroke="currentColor" strokeWidth="1.8"/>
    </svg>
  );
}

export function LeafLensIcon() {
  return (
    <svg viewBox="0 0 40 36" fill="none">
      <path d="M4 25C5 12 16 4 29 4C30 17 22 28 9 29" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M8 28L24 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="28" cy="23" r="7" stroke="currentColor" strokeWidth="1.8"/>
      <path d="M33 28L38 33" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}


export function BotanistBotIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" overflow="visible">

      {/* Robot Head and Body - Slightly Smaller */}
      <g transform="translate(2.4 2.16) scale(0.88)">

        {/* Robot Head */}
        <path
          d="M8 17C8 12.5 11.5 9 16 9H25C29.5 9 33 12.5 33 17V27H8V17Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Robot Antenna */}
        <path
          d="M20 9V5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="20" cy="4" r="1.5" fill="currentColor" />

        {/* Eyes */}
        <circle cx="15" cy="19" r="2" fill="currentColor" />
        <circle cx="26" cy="19" r="2" fill="currentColor" />

        {/* Mouth */}
        <path
          d="M15 24H26"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Side Details */}
        <path
          d="M5 17V24M35 17V24"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

      </g>

      

{/* Large Conversation Bubble and Dots */}
<g transform="translate(7.0 -7.5)">

  <path
    d="M25 1
       H32.5
       C36.2 1 39 3.8 39 7.5
       C39 11.2 36.2 14 32.5 14
       H25
       C24.5 14 24 14.4 23.8 15
       L21.8 18.5
       C21.2 19.5 19.8 19 20.2 17.8
       L21.5 14
       C19.5 12.5 18.5 10.2 18.5 7.5
       C18.5 3.8 21.3 1 25 1Z"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinejoin="round"
    strokeLinecap="round"
  />

  {/* Three Conversation Dots */}
  <circle cx="24.5" cy="7.5" r="1" fill="currentColor" />
  <circle cx="29" cy="7.5" r="1" fill="currentColor" />
  <circle cx="33.5" cy="7.5" r="1" fill="currentColor" />

</g>

    </svg>
  );
}


export function WeatherGuideIcon() {
  return (
    <svg viewBox="0 0 40 36" fill="none">
      {/* Sun */}
      <circle
        cx="13"
        cy="13"
        r="6"
        stroke="currentColor"
        strokeWidth="1.8"
      />

      <path
        d="M13 2V4M13 22V24M2 13H4M22 13H24M5 5L7 7M19 19L21 21M21 5L19 7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Symmetrical Cloud */}
      <path
        d="M13 26
           C10 26 8 24 8 21
           C8 18 10 16 13 16
           C14 12 17 10 20 10
           C23 10 26 12 27 16
           C30 16 32 18 32 21
           C32 24 30 26 27 26
           H13Z"
        fill="#F7F1E5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}


export function BotanistMark() {
  return (
    <svg viewBox="0 0 48 48" fill="none">
      {/* Flower petals */}
      <g fill="#365B43">
        <ellipse cx="24" cy="9" rx="5" ry="8" />
        <ellipse cx="24" cy="9" rx="5" ry="8" transform="rotate(60 24 24)" />
        <ellipse cx="24" cy="9" rx="5" ry="8" transform="rotate(120 24 24)" />
        <ellipse cx="24" cy="9" rx="5" ry="8" transform="rotate(180 24 24)" />
        <ellipse cx="24" cy="9" rx="5" ry="8" transform="rotate(240 24 24)" />
        <ellipse cx="24" cy="9" rx="5" ry="8" transform="rotate(300 24 24)" />
      </g>

      {/* Flower center */}
      <circle cx="24" cy="24" r="5" fill="#C49A45" />
      <circle cx="24" cy="24" r="2" fill="#294633" />

      {/* Stem */}
      <path
        d="M24 29C24 35 23 40 20 44"
        stroke="#294633"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Leaf */}
      <path
        d="M22 37C12 37 8 31 10 25C18 25 23 29 22 37Z"
        fill="#365B43"
      />

      {/* Dark leaf vein */}
      <path
        d="M12 27L21 36"
        stroke="#294633"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}




export function BotanicalHeroIllustration() {
  return (
    <svg viewBox="0 0 420 380" fill="none">
      {/* Background circle */}
      <circle cx="210" cy="190" r="155" fill="#E9E2D2" />

      {/* Main stem */}
      <path
        d="M205 320C205 270 215 220 210 160"
        stroke="#365B43"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Left branch */}
      <path
        d="M207 255C175 230 155 210 145 180"
        stroke="#365B43"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Right branch */}
      <path
        d="M210 220C245 200 263 177 270 150"
        stroke="#365B43"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Large left leaf */}
      <path
        d="M145 180C95 176 78 133 91 99C132 103 159 135 145 180Z"
        fill="#78845A"
      />
      <path
        d="M95 108C112 130 130 151 145 180"
        stroke="#294633"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Right leaf */}
      <path
        d="M270 150C276 110 315 91 345 103C343 138 313 163 270 150Z"
        fill="#365B43"
      />
      <path
        d="M278 147L337 108"
        stroke="#294633"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Lower leaf */}
      <path
        d="M205 275C164 264 151 289 158 319C184 321 204 303 205 275Z"
        fill="#B66E4D"
      />
      <path
        d="M162 294L202 278"
        stroke="#294633"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Flower petals */}
      <g fill="#B66E4D">
        <ellipse cx="210" cy="85" rx="19" ry="38" />
        <ellipse cx="210" cy="85" rx="19" ry="38" transform="rotate(60 210 145)" />
        <ellipse cx="210" cy="85" rx="19" ry="38" transform="rotate(120 210 145)" />
        <ellipse cx="210" cy="85" rx="19" ry="38" transform="rotate(180 210 145)" />
        <ellipse cx="210" cy="85" rx="19" ry="38" transform="rotate(240 210 145)" />
        <ellipse cx="210" cy="85" rx="19" ry="38" transform="rotate(300 210 145)" />
      </g>

      {/* Flower center */}
      <circle cx="210" cy="145" r="19" fill="#C49A45" />
      <circle cx="210" cy="145" r="7" fill="#294633" />

      {/* Ground */}
      <path
        d="M105 330H310"
        stroke="#B6A88D"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
