import { TextLayer, Caption } from "@/stores/editorStore";

export function renderCanvasFrame(
  canvas: HTMLCanvasElement, 
  video: HTMLVideoElement, 
  currentTime: number,
  textLayers: TextLayer[],
  captions: Caption[],
  captionStyle: string,
  captionColor: string = '#FFFFFF',
  captionFontSize: number = 36
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Use getBoundingClientRect to map the physical size, ensuring high DPI support
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.scale(dpr, dpr);
  
  const displayW = rect.width;
  const displayH = rect.height;

  // RENDER TEXT LAYERS
  const activeLayers = textLayers.filter(l => l.isVisible && currentTime >= l.startSec && currentTime <= l.endSec);
  
  for (const layer of activeLayers) {
    const { x, y, text, style } = layer;
    const posX = (x / 100) * displayW;
    const posY = (y / 100) * displayH;
    
    let scale = 1;
    let opacity = 1;
    let yOffset = 0;
    const elapsed = currentTime - layer.startSec;
    
    // Process Animation Effects
    if (style.animation === 'Fade In' && elapsed < 0.5) {
        opacity = elapsed / 0.5;
    }
    if (style.animation === 'Pop' && elapsed < 0.3) {
        scale = 0.5 + Math.sin((elapsed / 0.3) * Math.PI / 2) * 0.5;
    }
    if (style.animation === 'Slide Up' && elapsed < 0.5) {
        opacity = elapsed / 0.5;
        yOffset = 30 * (1 - (elapsed / 0.5));
    }
    
    let displayText = style.isUppercase ? text.toUpperCase() : text;
    if (style.animation === 'Typewriter') {
        const charsToShow = Math.floor(elapsed * 20); // 20 chars per second
        displayText = displayText.slice(0, charsToShow);
    }

    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, opacity));
    ctx.translate(posX, posY + yOffset);
    ctx.scale(scale, scale);

    const fontStyle = style.isItalic ? 'italic' : 'normal';
    const fontWeight = style.isBold ? 'bold' : 'normal';
    
    // Normalize size (assuming 360 width is baseline Mobile aspect 9:16)
    const pxSize = style.fontSize * (displayW / 360); 
    
    ctx.font = `${fontStyle} ${fontWeight} ${pxSize}px "${style.fontFamily}", sans-serif`;
    ctx.fillStyle = style.color;
    ctx.textAlign = style.textAlign as CanvasTextAlign;
    ctx.textBaseline = 'middle';
    
    // Emphasize Stroke and shadow (replicates burn-in subtitle styles in FFMpeg)
    ctx.shadowColor = 'rgba(0,0,0,0.8)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 4;
    ctx.lineWidth = pxSize * 0.08;
    ctx.strokeStyle = 'black';
    
    const lines = displayText.split('\n');
    const lineHeight = pxSize * 1.2;
    const startY = -(lines.length - 1) * lineHeight / 2; // Center anchoring for block
    
    lines.forEach((line, idx) => {
       const lY = startY + (idx * lineHeight);
       ctx.strokeText(line, 0, lY);
       ctx.fillText(line, 0, lY);
    });
    
    ctx.restore();
  }

  // RENDER AUTO-CAPTIONS
  const activeCaptions = captions.filter(c => currentTime >= c.startSec && currentTime <= c.endSec);
  if (activeCaptions.length > 0) {
    const currentWord = activeCaptions[0].word;
    
    ctx.save();
    const cx = displayW / 2;
    const cy = displayH * 0.75; // 75% depth positioning (lower middle)
    
    let fontSize = captionFontSize * (displayW / 360);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    if (captionStyle === 'Bold') {
      ctx.font = `900 ${fontSize * 1.6}px "Inter", sans-serif`;
      ctx.fillStyle = captionColor;
      ctx.strokeStyle = '#05070A';
      ctx.lineWidth = fontSize * 0.15;
      
      ctx.shadowColor = 'black';
      ctx.shadowBlur = 12;
      ctx.strokeText(currentWord.toUpperCase(), cx, cy);
      ctx.fillText(currentWord.toUpperCase(), cx, cy);
      
    } else if (captionStyle === 'Neon') {
      ctx.font = `bold ${fontSize * 1.4}px "Inter", sans-serif`;
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = captionColor !== '#FFFFFF' && captionColor !== '#ffffff' ? captionColor : '#FF00FF';
      ctx.shadowBlur = 20;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
      ctx.fillText(currentWord, cx, cy);
      ctx.shadowBlur = 40; // Double hit for intense aura
      ctx.fillText(currentWord, cx, cy);
      
    } else if (captionStyle === 'Newspaper') {
       ctx.font = `italic 900 ${fontSize * 1.2}px "Georgia", serif`;
       
       const tm = ctx.measureText(currentWord);
       const bgWidth = tm.width + 30;
       const bgHeight = fontSize * 1.5;
       
       ctx.shadowColor = 'rgba(0,0,0,0.5)';
       ctx.shadowBlur = 15;
       ctx.shadowOffsetY = 5;
       
       ctx.fillStyle = '#FFFFFF';
       // Tilt BG slightly
       ctx.translate(cx, cy);
       ctx.rotate(-2 * Math.PI / 180);
       ctx.fillRect(-bgWidth/2, -bgHeight/2, bgWidth, bgHeight);
       
       ctx.fillStyle = captionColor !== '#FFFFFF' && captionColor !== '#ffffff' ? captionColor : '#111111';
       ctx.shadowColor = 'transparent';
       ctx.fillText(currentWord, 0, 0);
       
    } else {
       // Minimal
       ctx.font = `500 ${fontSize}px "Inter", sans-serif`;
       ctx.fillStyle = captionColor;
       ctx.shadowColor = 'rgba(0,0,0,0.7)';
       ctx.shadowBlur = 5;
       ctx.shadowOffsetY = 2;
       ctx.fillText(currentWord, cx, cy);
    }
    ctx.restore();
  }
}
