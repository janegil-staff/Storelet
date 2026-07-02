// src/app/api/upload-signature/route.js
// Signed-upload flow. The browser can't be trusted with the Cloudinary API
// secret, so instead: the merchant asks THIS route for a signature, we sign the
// upload params server-side with the secret, and hand back only the signature +
// timestamp. The browser then uploads directly to Cloudinary using them. The
// secret never leaves the server, and only signed-in users can request a sig.

import crypto from 'crypto';
import { handle, requireUser } from '../../../lib/context.js';

export const POST = handle(async () => {
  // Only authenticated merchants may upload.
  await requireUser();

  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  if (!apiKey || !apiSecret || !cloudName) {
    return Response.json({ error: 'image uploads are not configured' }, { status: 500 });
  }

  // Params we want to lock into the signature. `folder` keeps product images
  // tidy in your Cloudinary account. Add/adjust params here later for logos etc.
  const timestamp = Math.round(Date.now() / 1000);
  const folder = 'storelet/products';

  // Cloudinary signature = SHA1 of the sorted params + secret.
  const toSign = `folder=${folder}&timestamp=${timestamp}`;
  const signature = crypto.createHash('sha1').update(toSign + apiSecret).digest('hex');

  return Response.json({
    signature,
    timestamp,
    folder,
    apiKey,
    cloudName,
  });
});
