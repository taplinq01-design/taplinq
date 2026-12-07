import { BeyondBobaCard, beyondBobaMetadata, beyondBobaViewport } from './BeyondBobaCard';
import { VIJAY } from './people';

/* /b1: Vijay Nandu (Beyond Boba). Opened by tapping his NFC business card. Details in ./people.ts */

export const metadata = beyondBobaMetadata(VIJAY);
export const viewport = beyondBobaViewport;

export default function Page() {
  return <BeyondBobaCard person={VIJAY} />;
}
