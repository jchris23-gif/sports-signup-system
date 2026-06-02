"use client";

import { QRCodeSVG } from "qrcode.react";

export function SignupQrCode({ signupUrl }: { signupUrl: string }) {
  return (
    <div className="inline-flex rounded-md border border-line bg-white p-5 shadow-soft">
      <QRCodeSVG value={signupUrl} size={220} includeMargin imageSettings={undefined} />
    </div>
  );
}
