/** Experimento: com `true`, o cartão do país ideal (na tela e no PNG) usa a cor do espectro de quem fez o teste; com `false`, a cor fixa do país. */
export const TINT_BY_SPECTRUM = true;

/** Matiz (0-360) e saturação (0-1, em HSL) de uma cor `#RRGGBB`. */
export function hueAndSaturation(hex: string): { hue: number; saturation: number } {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  if (delta === 0) return { hue: 0, saturation: 0 };
  const lightness = (max + min) / 2;
  const saturation = delta / (1 - Math.abs(2 * lightness - 1));
  const raw = max === r ? ((g - b) / delta) % 6 : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
  return { hue: (raw * 60 + 360) % 360, saturation };
}

/**
 * O filtro CSS que leva uma arte de matiz `imageHue` para o tom de `targetHex`: gira o matiz e, quando o alvo é quase cinza
 * (centro, anarquismo), tira a cor em vez de girar, porque cinza não tem matiz.
 */
export function tintFilter(imageHue: number, targetHex: string): string {
  const { hue, saturation } = hueAndSaturation(targetHex);
  if (saturation < 0.2) return 'grayscale(0.9)';
  return `hue-rotate(${Math.round((hue - imageHue + 360) % 360)}deg)`;
}

/** A matriz 3x3 (linha a linha) que faz o mesmo que `tintFilter`: gira o matiz (como o `hue-rotate` do CSS) ou tira a cor. */
export function tintMatrix(imageHue: number, targetHex: string): number[] {
  const { hue, saturation } = hueAndSaturation(targetHex);
  if (saturation < 0.2) {
    const keep = 1 - 0.9;
    return [0.2126 + 0.7874 * keep, 0.7152 - 0.7152 * keep, 0.0722 - 0.0722 * keep, 0.2126 - 0.2126 * keep, 0.7152 + 0.2848 * keep, 0.0722 - 0.0722 * keep, 0.2126 - 0.2126 * keep, 0.7152 - 0.7152 * keep, 0.0722 + 0.9278 * keep];
  }
  const angle = (((hue - imageHue + 360) % 360) * Math.PI) / 180;
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [0.213 + c * 0.787 - s * 0.213, 0.715 - c * 0.715 - s * 0.715, 0.072 - c * 0.072 + s * 0.928, 0.213 - c * 0.213 + s * 0.143, 0.715 + c * 0.285 + s * 0.14, 0.072 - c * 0.072 - s * 0.283, 0.213 - c * 0.213 - s * 0.787, 0.715 - c * 0.715 + s * 0.715, 0.072 + c * 0.928 + s * 0.072];
}

/** A imagem em `src` com a matriz aplicada, como data URL. No cartão de compartilhamento o filtro do CSS não vale (o Safari não o tem no canvas). */
export async function tintedDataUrl(src: string, matrix: number[]): Promise<string> {
  const image = new Image();
  image.src = src;
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) return src;
  ctx.drawImage(image, 0, 0);
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const px = data.data;
  for (let i = 0; i < px.length; i += 4) {
    const [r, g, b] = [px[i], px[i + 1], px[i + 2]];
    px[i] = matrix[0] * r + matrix[1] * g + matrix[2] * b;
    px[i + 1] = matrix[3] * r + matrix[4] * g + matrix[5] * b;
    px[i + 2] = matrix[6] * r + matrix[7] * g + matrix[8] * b;
  }
  ctx.putImageData(data, 0, 0);
  return canvas.toDataURL('image/jpeg', 0.92);
}
