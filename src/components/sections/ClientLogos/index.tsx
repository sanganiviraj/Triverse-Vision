import Image from 'next/image';

const CLIENTS = [
  { name: 'Tech Tone', src: '/assets/clients/tech-tone.png', width: 400, height: 213 },
  { name: 'Gyani Media', src: '/assets/clients/gyani-media.png', width: 400, height: 195 },
  { name: 'Ahmedabad Media Viral', src: '/assets/clients/ahmedabad-media-viral.png', width: 400, height: 295 },
  { name: 'Gyani Paps', src: '/assets/clients/gyani-paps.png', width: 400, height: 343 },
];

// Each group repeats the logos so one group always spans wider than the viewport;
// the track slides by exactly one group for a seamless loop.
const GROUP = [...CLIENTS, ...CLIENTS];

export default function ClientLogos() {
  return (
    <section className="clients" aria-label="Brands we have worked with">
      <div className="clients-viewport">
        <div className="clients-track">
          {[0, 1].map((g) => (
            <ul key={g} className="clients-group" aria-hidden={g === 1 || undefined}>
              {GROUP.map((c, i) => (
                <li key={i}>
                  <Image
                    src={c.src}
                    alt={g === 0 && i < CLIENTS.length ? c.name : ''}
                    width={c.width}
                    height={c.height}
                    sizes="120px"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
