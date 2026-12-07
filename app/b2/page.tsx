import { BeyondBobaCard, beyondBobaMetadata, beyondBobaViewport } from '../b1/BeyondBobaCard';
import { DHRUVI } from '../b1/people';

/* /b2: Dhruvi Nandu (Beyond Boba). Opened by tapping her NFC business card. Details in ../b1/people.ts */

export const metadata = beyondBobaMetadata(DHRUVI);
export const viewport = beyondBobaViewport;

export default function Page() {
  return <BeyondBobaCard person={DHRUVI} />;
}
