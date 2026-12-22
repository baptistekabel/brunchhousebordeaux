import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

/* Bannière partenaire 1PACT Pare-Brise, fixée en bas de la page menu.
   Reprend l'image de partage de 1pactparebrise.fr (« Vu du siège ») : pare-brise, photo de l'atelier, tableau de bord clair. */

const STORAGE_KEY = 'bh-1pact-banner-closed';
const PARTNER_URL = 'https://1pactparebrise.fr';
const GLASS = 'M4 160 L18 22 Q20 10 32 9 Q179 0 326 9 Q338 10 340 22 L354 160 Q355 171 343 172 Q179 177 15 172 Q3 171 4 160 Z';

const Wrap = styled(motion.aside)`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 900;
  box-sizing: border-box;
  padding: 14px 16px calc(14px + env(safe-area-inset-bottom, 0px));
  background: #ffffff;
  border-radius: 24px 24px 0 0;
  box-shadow: 0 -14px 30px -12px rgba(0, 0, 0, 0.45);
  font-family: 'Inter Tight', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --bh-title: clamp(17px, 5.9vw, 26px);

  @media (min-width: 480px) {
    left: auto;
    right: 20px;
    bottom: 20px;
    width: 390px;
    padding-bottom: 14px;
    border-radius: 24px;
    box-shadow: 0 18px 40px -12px rgba(0, 0, 0, 0.55);
    --bh-title: 23px;
  }
`;

const Close = styled.button`
  position: absolute;
  top: -46px;
  right: 8px;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  background: none;
  display: grid;
  place-items: center;
  cursor: pointer;

  span {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: rgba(253, 249, 240, 0.94);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
    display: grid;
    place-items: center;
  }
`;

const Glass = styled.a`
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 358 / 176;
  color: #ffffff;
  text-decoration: none;

  > svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
`;

const Mirror = styled.span`
  position: absolute;
  left: 50%;
  top: 1%;
  width: 16%;
  height: 10.5%;
  transform: translateX(-50%);
  box-sizing: border-box;
  padding: 3px 4px;
  border-radius: 999px;
  background: #121417;

  &::before {
    content: '';
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 999px;
    background: linear-gradient(160deg, #6e8fb8, #22324a 60%, #121a26);
  }
`;

const GlassText = styled.span`
  position: absolute;
  left: 8.5%;
  right: 8.5%;
  top: 28%;
  display: block;
`;

const Title = styled.strong`
  display: block;
  font-size: var(--bh-title);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.08;
  text-shadow: 0 2px 16px rgba(0, 0, 0, 0.35);
`;

const Underlined = styled.span`
  position: relative;
  display: inline-block;
  color: #8fd8ff;

  svg {
    position: absolute;
    left: -2%;
    bottom: -0.16em;
    width: 104%;
    height: 0.3em;
    overflow: visible;
  }
`;

const Place = styled.span`
  display: block;
  margin-top: 0.9em;
  font-size: 13px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
`;

const Dash = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 4px 0;
`;

const Partners = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;

  small {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #4a5260;
    white-space: nowrap;
  }

  div {
    display: flex;
    align-items: center;
    gap: 7px;
    color: #4a5260;
    font-size: 13px;
  }
`;

const PactLogo = styled.img`
  width: 86px;
  height: auto;
`;

const BrunchLogo = styled.img`
  height: 40px;
  width: auto;
  margin: -4px 0 -4px -6px;
`;

const Cta = styled.a`
  flex: none;
  display: flex;
  align-items: center;
  gap: 10px;
  height: 46px;
  box-sizing: border-box;
  padding: 0 7px 0 18px;
  border-radius: 999px;
  background: #1769d2;
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.01em;
  white-space: nowrap;
  text-decoration: none;
  box-shadow: 0 12px 22px -12px rgba(23, 105, 210, 0.9);
  transition: background 0.2s ease;

  &:hover {
    background: #1259b8;
    color: #ffffff;
  }

  span {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: #ffffff;
    display: grid;
    place-items: center;
  }
`;

const PartnerBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let closed = false;
    try {
      closed = sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch (e) {
      /* stockage indisponible : la bannière s'affiche */
    }
    if (closed) return undefined;
    const timer = setTimeout(() => setVisible(true), 600);
    return () => clearTimeout(timer);
  }, []);

  const close = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch (e) {
      /* rien à faire */
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <Wrap
          aria-label="Offre partenaire 1PACT Pare-Brise"
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          exit={{ y: '130%' }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <Close type="button" onClick={close} aria-label="Fermer la bannière">
            <span>
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#013927" strokeWidth="1.8" strokeLinecap="round">
                <path d="M2 2l8 8M10 2l-8 8" />
              </svg>
            </span>
          </Close>

          <Glass href={PARTNER_URL} target="_blank" rel="noopener">
            <svg aria-hidden="true" viewBox="0 0 358 176" preserveAspectRatio="none">
              <defs>
                <clipPath id="bh-ws-clip"><path d={GLASS} /></clipPath>
                <linearGradient id="bh-ws-left" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#05080F" stopOpacity=".86" />
                  <stop offset=".58" stopColor="#05080F" stopOpacity=".5" />
                  <stop offset="1" stopColor="#05080F" stopOpacity=".1" />
                </linearGradient>
                <linearGradient id="bh-ws-tint" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#0A4FB8" stopOpacity=".95" />
                  <stop offset=".13" stopColor="#1769D2" stopOpacity=".5" />
                  <stop offset=".32" stopColor="#0B1E3C" stopOpacity="0" />
                  <stop offset="1" stopColor="#05080F" stopOpacity=".5" />
                </linearGradient>
              </defs>
              <g clipPath="url(#bh-ws-clip)">
                <rect width="358" height="176" fill="#0B1E3C" />
                <image href="/images/partner/1pact-atelier.webp" x="0" y="-40" width="358" height="270" preserveAspectRatio="xMidYMid slice" />
                <rect width="358" height="176" fill="url(#bh-ws-left)" />
                <rect width="358" height="176" fill="url(#bh-ws-tint)" />
              </g>
              <path d={GLASS} fill="none" stroke="#121417" strokeWidth="5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              <path d={GLASS} fill="none" stroke="#5B616B" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
            </svg>
            <Mirror aria-hidden="true" />
            <GlassText>
              <Title>
                Votre pare-brise remplacé,<br />
                des{' '}
                <Underlined>
                  cadeaux
                  <svg aria-hidden="true" viewBox="0 0 200 10" preserveAspectRatio="none">
                    <path d="M2 7 C 50 2, 120 2, 198 6" fill="none" stroke="#14B4F5" strokeWidth="6" strokeLinecap="round" />
                  </svg>
                </Underlined>{' '}
                à gagner.
              </Title>
              <Place>Atelier à Pompignac, près de Bordeaux</Place>
            </GlassText>
          </Glass>

          <Dash>
            <Partners>
              <small>En partenariat avec</small>
              <div>
                <PactLogo src="/images/partner/1pact-logo.webp" alt="1PACT Pare-Brise" width="480" height="160" />
                <span aria-hidden="true">×</span>
                <BrunchLogo src="/logoBrunch.png" alt="Brunch House" width="624" height="400" />
              </div>
            </Partners>
            <Cta href={PARTNER_URL} target="_blank" rel="noopener">
              J'en profite
              <span>
                <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="#1769D2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
            </Cta>
          </Dash>
        </Wrap>
      )}
    </AnimatePresence>
  );
};

export default PartnerBanner;
