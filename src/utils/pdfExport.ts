import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

function oklchToRgb(l: number, c: number, h: number, alpha: number = 1): string {
  const hRad = (h * Math.PI) / 180;
  
  const aLab = c * Math.cos(hRad);
  const bLab = c * Math.sin(hRad);

  const l_ = l + 0.3963377774 * aLab + 0.2158037573 * bLab;
  const m_ = l - 0.1055613458 * aLab - 0.0638541728 * bLab;
  const s_ = l - 0.0894841775 * aLab - 1.2914855480 * bLab;

  const l3 = l_ * l_ * l_;
  const m3 = m_ * m_ * m_;
  const s3 = s_ * s_ * s_;

  const rLin = +4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3;
  const gLin = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3;
  const bLin = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.7076147010 * s3;

  const toSRGB = (val: number) => {
    const clamped = Math.max(0, Math.min(1, val));
    const companded = clamped <= 0.0031308
      ? 12.92 * clamped
      : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
    return Math.round(companded * 255);
  };

  const r = toSRGB(rLin);
  const g = toSRGB(gLin);
  const b = toSRGB(bLin);

  if (alpha < 1) {
    return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
  }
  return `rgb(${r}, ${g}, ${b})`;
}

export function replaceOklchInCss(cssText: string): string {
  if (!cssText || !cssText.includes('oklch')) return cssText;
  
  return cssText.replace(
    /oklch\(\s*([\d.%]+)\s+([\d.%]+)\s+([\d.%]+)(?:\s*\/\s*([\d.%]+))?\s*\)/gi,
    (match, p1, p2, p3, p4) => {
      try {
        let l = parseFloat(p1);
        if (p1.endsWith('%')) l /= 100;

        let c = parseFloat(p2);
        if (p2.endsWith('%')) c /= 100;

        let h = parseFloat(p3);

        let alpha = 1;
        if (p4 !== undefined) {
          alpha = parseFloat(p4);
          if (p4.endsWith('%')) alpha /= 100;
        }

        return oklchToRgb(l, c, h, alpha);
      } catch {
        return 'rgb(0, 0, 0)';
      }
    }
  );
}

export function sanitizeClonedDocForHtml2Canvas(clonedDoc: Document): void {
  // 1. Clean all style tags
  const styleElements = clonedDoc.querySelectorAll('style');
  styleElements.forEach((styleEl) => {
    if (styleEl.textContent) {
      styleEl.textContent = replaceOklchInCss(styleEl.textContent);
    }
  });

  // 2. Clean inline style attributes on all elements
  const allElements = clonedDoc.querySelectorAll('*[style]');
  allElements.forEach((el) => {
    const styleAttr = el.getAttribute('style');
    if (styleAttr && styleAttr.includes('oklch')) {
      el.setAttribute('style', replaceOklchInCss(styleAttr));
    }
  });
}

export async function exportElementToPDF(element: HTMLElement, filename: string): Promise<void> {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
    onclone: (clonedDoc) => {
      sanitizeClonedDocForHtml2Canvas(clonedDoc);
    }
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();
  
  const imgWidth = pdfWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;
  
  let heightLeft = imgHeight;
  let position = 0;

  pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
  heightLeft -= pdfHeight;

  while (heightLeft > 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;
  }

  pdf.save(filename);
}
