// Decorative cityscapes use a shared skyline with a different landmark for each role.
export default function CareerScene({ law = false }: { law?: boolean }) {
  const id = law ? "law" : "civic";
  const sky = law ? "#287a73" : "#bb7755";
  const light = law ? "#87ffdc" : "#ffcf82";
  const shade = law ? "#0c3438" : "#3f3941";
  const ink = "#071e24";
  const towers = law ? [47, 69, 50, 94, 126, 76, 92, 53, 68, 109, 77, 136, 102, 86] : [45, 28, 49, 65, 78, 38, 58, 56, 28, 50, 32, 59, 44, 34];

  return (
    <svg className="career-scene" viewBox="0 0 480 220" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id + "-sky"} x2="0" y2="1">
          <stop stopColor={law ? "#081e29" : "#212f42"} />
          <stop offset=".56" stopColor={sky} />
          <stop offset="1" stopColor={light} />
        </linearGradient>
        <pattern id={id + "-windows"} width="24" height="18" patternUnits="userSpaceOnUse">
          <path fill={light} d="M2 2h4v5H2zM10 11h4v5h-4z" />
          <path fill={sky} d="M10 2h4v5h-4zM18 2h4v5h-4zM2 11h4v5H2zM18 11h4v5h-4z" />
        </pattern>
        <pattern id={id + "-glass"} width="18" height="26" patternUnits="userSpaceOnUse">
          <path fill={light} d="M2 2h10v18H2z" />
          <path stroke={shade} d="M7 2v18M2 9h10" />
        </pattern>
      </defs>
      <path fill={`url(#${id}-sky)`} d="M0 0h480v220H0z" />
      <g fill={light}>
        <circle cx={law ? 374 : 171} cy={law ? 53 : 116} r={law ? 43 : 82} opacity=".10" />
        <circle cx={law ? 374 : 171} cy={law ? 53 : 116} r={law ? 33 : 68} opacity=".15" />
        <circle cx={law ? 374 : 171} cy={law ? 53 : 116} r={law ? 23 : 53} fill={law ? "#dbfff3" : "#ffe4a4"} />
        {law && Array.from({length: 42}, (_, i) => (
          <circle key={i} cx={(i * 137) % 480} cy={8 + (i * i * 13) % 94} r={i % 4 ? .7 : 1.4} />
        ))}
        <path opacity=".45" d="M80 62h72l6-4h24l6 4h16v2H80zM320 88h68l9-5h32l5 5h46v3H320zM110 110h108v3H110z" />
      </g>
      {!law && <path fill="#584651" opacity=".7" d="M0 98l80 32 43-12 60 23 65-30 38 9 94-39 45 20 55-28v147H0z" />}
      <g shapeRendering="crispEdges">
        {towers.map((h, i) => (
          <g key={i} transform={`translate(${i * 36} ${208-h})`}>
            <path fill={shade} d={`M0 0h40v${h}H0zM6 0v-6h18v6z`} />
            <path fill={ink} opacity=".6" d={`M29 0h11v${h}H29z`} />
            <rect x="3" y="5" width="24" height={h-6} fill={`url(#${id}-windows)`} opacity=".55" />
          </g>
        ))}
      </g>
      {law ? (
        <g>
          <path fill={ink} d="M193 191V97l92-49 92 49v94z" />
          <path fill={shade} d="M193 103h184v86H193z" />
          <path fill={`url(#${id}-glass)`} d="M207 126h156v53H207z" opacity=".7" />
          <path fill={ink} d="M263 120h44v73h-44z" />
          <path fill={light} d="M272 148a13 13 0 0 1 26 0v39h-26z" />
          <path stroke={ink} strokeWidth="2" d="M285 133v57m-14-40h28" />
          {[196, 227, 258, 300, 331, 362].map(x => (
            <g key={x} transform={`translate(${x} 115)`}>
              <path fill={ink} d="M0 0h12v72H0zM-4 0h20v7H-4zM-4 66h20v8H-4z" />
              <path fill={light} d="M0 7h3v59H0zM-4 0h20v2H-4zM-4 66h20v2H-4z" />
            </g>
          ))}
          <path fill={ink} stroke={light} strokeWidth="2" d="M181 102L285 46l104 56z" />
          <path fill="none" stroke={sky} strokeWidth="3" d="M204 96l81-43 81 43M186 109h198" />
          <g transform="translate(268 62)" fill="none" stroke={light} strokeWidth="1.8">
            <path d="M17 0v29M3 8l14-3 14 3M10 29h14M3 8l-6 13H9zM31 8l-6 13h12z" />
            <path fill={light} d="M-3 21q6 8 12 0M25 21q6 8 12 0" />
          </g>
        </g>
      ) : (
        <g>
          <path fill={shade} d="M174 123h226v69H174z" />
          <path fill={`url(#${id}-glass)`} d="M182 132h207v48H182z" />
          <path fill={ink} d="M164 128l23-25h200l23 25zM174 151h226v4H174z" />
          <path stroke={light} strokeWidth="2" d="M165 128h244M188 104h200" />
          <path fill={shade} d="M253 190V80h68v110z" />
          <path fill={ink} d="M246 83l41-32 41 32zM247 122h80v6h-80zM264 191v-40a23 23 0 0 1 46 0v40z" />
          <path stroke={light} strokeWidth="2" fill="none" d="M244 83l43-33 43 33M287 50V20M254 85h66M247 122h80M265 190v-39a22 22 0 0 1 44 0v39" />
          <path fill={light} d="M288 21q14-5 28 2v12q-14-7-28-2zM273 190v-39a14 14 0 0 1 28 0v39z" />
          <circle cx="287" cy="103" r="14" fill={light} stroke={ink} strokeWidth="3" />
          <path stroke={ink} strokeWidth="2" fill="none" d="M287 94v9l6 3M287 136v54m-14-37h28" />
        </g>
      )}
      <path fill={ink} d="M0 190h480v30H0z" />
      <path stroke={light} opacity=".55" strokeWidth="2" d="M184 189h201m-134 5h68m-75 5h82m-90 5h98" />
      {[105, 142, 423, 459].map((x,i) => (
        <g key={x} transform={`translate(${x} 201) scale(${i%2 ? .75 : 1})`} fill={ink}>
          <path d="M-3 0l2-77h3L4 0z" />
          {law ? <path d="M0-96Q-42-8 0-16Q42-8 0-96" /> :
            [-80,-45,0,45,80].map(angle => <path key={angle} transform={`translate(0 -72) rotate(${angle})`} d="M0 0Q-13-32 9-42Q3-32 0 0" />)}
        </g>
      ))}
      {[165,404].map(x => <g key={x} transform={`translate(${x} 194)`}>
        <path stroke={ink} strokeWidth="3" d="M0 0v-35" />
        <circle cy="-38" r="10" fill={light} opacity=".18" />
        <circle cy="-38" r="4" fill={light} />
      </g>)}
    </svg>
  );
}
