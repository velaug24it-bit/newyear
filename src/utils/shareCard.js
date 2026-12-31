/**
 * Client-side card PNG rendering and explicit share-link encoding/decoding.
 * Nothing is encoded into the URL or transmitted unless the user explicitly clicks Share or Copy Link.
 */

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const paragraphs = String(text || '').split('\n');
  let currentY = y;

  for (let p = 0; p < paragraphs.length; p++) {
    const words = paragraphs[p].trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      currentY += lineHeight * 0.6;
      continue;
    }

    let line = '';
    for (let i = 0; i < words.length; i++) {
      const testLine = line ? `${line} ${words[i]}` : words[i];
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && line) {
        ctx.fillText(line, x, currentY);
        line = words[i];
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) {
      ctx.fillText(line, x, currentY);
      currentY += lineHeight;
    }
  }
  return currentY;
}

function drawMidnightCardBase(ctx, width, height) {
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#05070D');
  bg.addColorStop(0.5, '#101A32');
  bg.addColorStop(1, '#05070D');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const aura = ctx.createRadialGradient(width / 2, 340, 40, width / 2, 340, 580);
  aura.addColorStop(0, 'rgba(214, 173, 96, 0.24)');
  aura.addColorStop(1, 'rgba(5, 7, 13, 0)');
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 150; i++) {
    const sx = (Math.sin(i * 91.7) * 0.5 + 0.5) * width;
    const sy = (Math.cos(i * 47.3) * 0.5 + 0.5) * height;
    const r = (i % 3) + 0.8;
    ctx.fillStyle = i % 4 === 0 ? 'rgba(214,173,96,0.65)' : 'rgba(245,229,190,0.45)';
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = '#D6AD60';
  ctx.lineWidth = 3;
  ctx.strokeRect(56, 56, width - 112, height - 112);
  ctx.strokeStyle = 'rgba(245, 229, 190, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(76, 76, width - 152, height - 152);
}

export function renderPromiseCardPng({ name, goal, promise, thankYou }) {
  const width = 1200;
  const height = 1500;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  drawMidnightCardBase(ctx, width, height);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#D6AD60';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('THE NEXT CHAPTER · WELCOME 2027', width / 2, 160);

  ctx.fillStyle = '#F5E5BE';
  ctx.font = '600 68px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('MY 2027 PROMISE', width / 2, 245);

  ctx.strokeStyle = 'rgba(214, 173, 96, 0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 120, 285);
  ctx.lineTo(width / 2 + 120, 285);
  ctx.stroke();

  let cursorY = 365;
  const displayName = (name || '').trim() || 'A Dreamer Stepping Into 2027';
  ctx.fillStyle = '#A7C7E7';
  ctx.font = 'italic 30px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`Written by ${displayName}`, width / 2, cursorY);

  ctx.textAlign = 'left';
  const leftX = 140;
  const maxW = width - 280;

  const drawBlock = (label, value, fallback) => {
    cursorY += 85;
    ctx.fillStyle = '#D6AD60';
    ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(label.toUpperCase(), leftX, cursorY);

    cursorY += 46;
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'italic 34px "Cormorant Garamond", Georgia, serif';
    cursorY = wrapCanvasText(
      ctx,
      (value || '').trim() || fallback,
      leftX,
      cursorY,
      maxW,
      46
    );
  };

  drawBlock(
    'One Promise to Myself',
    promise,
    'To meet each day with courage, patience, and quiet faith in who I am becoming.'
  );
  drawBlock(
    'My Biggest 2027 Goal',
    goal,
    'Grow steadily, learn fearlessly, and turn my clearest vision into reality.'
  );
  drawBlock(
    'One Person I Want to Thank',
    thankYou,
    'Everyone who stood beside me through 2026 and reminded me to keep going.'
  );

  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(245, 229, 190, 0.85)';
  ctx.font = 'italic 26px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(
    '"Yesterday made us stronger. Today gives us hope. Tomorrow is ours to create."',
    width / 2,
    height - 150
  );

  ctx.fillStyle = '#D6AD60';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('2027', width / 2, height - 102);

  return canvas;
}

export function renderGreetingCardPng({
  recipientLabel,
  recipientName,
  message,
  senderName,
}) {
  const width = 1200;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  drawMidnightCardBase(ctx, width, height);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#D6AD60';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('THE NEXT CHAPTER · NEW YEAR 2027 GREETING', width / 2, 160);

  ctx.fillStyle = '#F5E5BE';
  ctx.font = '600 66px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('HAPPY NEW YEAR 2027', width / 2, 248);

  ctx.strokeStyle = 'rgba(214, 173, 96, 0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 130, 290);
  ctx.lineTo(width / 2 + 130, 290);
  ctx.stroke();

  let cursorY = 375;
  const toLine = (recipientName || '').trim()
    ? `Dear ${recipientName.trim()},`
    : `For ${recipientLabel || 'Someone Special'},`;
  ctx.fillStyle = '#A7C7E7';
  ctx.font = 'italic 36px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(toLine, width / 2, cursorY);

  cursorY += 85;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'italic 38px "Cormorant Garamond", Georgia, serif';
  cursorY = wrapCanvasText(ctx, message, 140, cursorY, width - 280, 56);

  cursorY += 55;
  ctx.textAlign = 'right';
  ctx.fillStyle = '#F5E5BE';
  ctx.font = 'italic 32px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(
    (senderName || '').trim()
      ? `Warmest wishes, ${senderName.trim()}`
      : 'Warmest wishes for 2027 ✨',
    width - 140,
    Math.min(cursorY, height - 220)
  );

  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(245, 229, 190, 0.78)';
  ctx.font = 'italic 24px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(
    '"Yesterday made us stronger. Today gives us hope. Tomorrow is ours to create."',
    width / 2,
    height - 135
  );

  return canvas;
}

export function canvasToBlob(canvas) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64url) {
  const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const pad = b64.length % 4 ? '='.repeat(4 - (b64.length % 4)) : '';
  const binary = atob(b64 + pad);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function buildShareUrl(kind, payload) {
  if (typeof window === 'undefined') return '';
  const encoded = toBase64Url(JSON.stringify(payload));
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#${kind}=${encoded}`;
}

export function parseSharedCardFromLocation() {
  if (typeof window === 'undefined') return null;

  const rawHash = window.location.hash ? window.location.hash.slice(1) : '';
  const rawSearch = window.location.search ? window.location.search.slice(1) : '';

  const sources = [new URLSearchParams(rawHash), new URLSearchParams(rawSearch)];
  for (const params of sources) {
    const promiseParam = params.get('promise');
    if (promiseParam) {
      try {
        const data = JSON.parse(fromBase64Url(promiseParam));
        return { kind: 'promise', data };
      } catch {
        return null;
      }
    }

    const greetingParam = params.get('greeting');
    if (greetingParam) {
      try {
        const data = JSON.parse(fromBase64Url(greetingParam));
        return { kind: 'greeting', data };
      } catch {
        return null;
      }
    }
  }
  return null;
}

export async function shareCardPackage({
  title,
  text,
  url,
  canvas,
  fileName,
}) {
  const fullText = `${text}\n\nView this 2027 card:\n${url}`;

  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      if (canvas && navigator.canShare) {
        const blob = await canvasToBlob(canvas);
        if (blob) {
          const file = new File([blob], fileName, { type: 'image/png' });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({
              title,
              text: fullText,
              files: [file],
            });
            return { status: 'shared-with-image' };
          }
        }
      }

      await navigator.share({
        title,
        text,
        url,
      });
      return { status: 'shared-link' };
    } catch (err) {
      if (err && err.name === 'AbortError') {
        return { status: 'cancelled' };
      }
    }
  }

  // Fallback: copy complete message + direct card link
  try {
    await navigator.clipboard.writeText(fullText);
    return { status: 'copied-fallback' };
  } catch {
    return { status: 'unavailable' };
  }
}
