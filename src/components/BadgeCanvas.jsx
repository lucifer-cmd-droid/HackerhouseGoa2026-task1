import React, { useEffect, useMemo, useState } from 'react';
import { toDataURL } from 'qrcode';

export const BadgeCanvas = React.forwardRef(
  ({ name, stack, title, badgeId, imageSrc }, ref) => {
    const displayName = name.trim() || 'SELVAMANI';
    const displayTitle = title.trim() || 'STUDENT FOUNDER & AI RESEARCHER';
    const displayStack = stack.trim() || 'AI RESEARCHER // RUST';
    const displayBadgeId = badgeId || 'HHG-2026-5466';

    const payload = useMemo(() => {
      return `https://hhgoa.com/verify?id=${encodeURIComponent(displayBadgeId)}&name=${encodeURIComponent(displayName)}&title=${encodeURIComponent(displayTitle)}&stack=${encodeURIComponent(displayStack)}`;
    }, [displayBadgeId, displayName, displayTitle, displayStack]);

    const [qrDataUrl, setQrDataUrl] = useState('');

    useEffect(() => {
      let mounted = true;
      toDataURL(payload, { errorCorrectionLevel: 'H', margin: 1, scale: 10 })
        .then((url) => {
          if (mounted) setQrDataUrl(url);
        })
        .catch(() => {
          if (mounted) setQrDataUrl('');
        });
      return () => {
        mounted = false;
      };
    }, [payload]);

    return (
      <div ref={ref} className="badge-canvas" style={{ width: 1200, height: 630 }}>
        <div className="badge-canvas__overlay badge-canvas__overlay--glow" />
        <div className="badge-canvas__overlay badge-canvas__overlay--pulse" />
        <div className="badge-canvas__header">
          <div className="badge-canvas__header-title">HH GOA 2026</div>
          <div className="badge-canvas__header-subtitle">HACKER HOUSE BUILDER BADGE</div>
        </div>

        <div className="badge-canvas__content-grid">
          <div className="badge-canvas__panel badge-canvas__panel--left">
            <div className="badge-canvas__avatar-ring">
              <div className="badge-canvas__avatar-frame">
                <img
                  src={imageSrc}
                  alt="Avatar"
                  className="badge-canvas__avatar-image"
                />
              </div>
            </div>
            <div className="badge-canvas__user-meta">
              <div className="badge-canvas__user-name">{displayName}</div>
              <div className="badge-canvas__user-stack">{displayStack}</div>
            </div>
          </div>

          <div className="badge-canvas__panel badge-canvas__panel--center">
            <div className="badge-canvas__info-card badge-canvas__info-card--wide">
              <div className="badge-canvas__info-label">TITLE</div>
              <div className="badge-canvas__info-value">{displayTitle}</div>
            </div>
            <div className="badge-canvas__info-card">
              <div className="badge-canvas__info-label">BADGE ID</div>
              <div className="badge-canvas__info-value">{displayBadgeId}</div>
            </div>
            <div className="badge-canvas__info-card">
              <div className="badge-canvas__info-label">LOCATION</div>
              <div className="badge-canvas__info-value">GOA, INDIA // OCT 2026</div>
            </div>
          </div>

          <div className="badge-canvas__panel badge-canvas__panel--right">
            <div className="badge-canvas__qr-box">
              {qrDataUrl ? (
                <img src={qrDataUrl} alt="Badge QR Code" className="badge-canvas__qr-image" />
              ) : (
                <div className="badge-canvas__qr-placeholder">QR GENERATING</div>
              )}
            </div>
            <div className="badge-canvas__qr-caption">Scan for verification</div>
          </div>
        </div>

        <div className="badge-canvas__footer">
          <span className="badge-canvas__footer-pill">X IMAGE READY</span>
          <span className="badge-canvas__footer-text">BUILDER PASS — COASTAL VERIFICATION</span>
        </div>
      </div>
    );
  }
);
