import { jsPDF } from 'jspdf';
import {
  company,
  certifications,
  naicsCodes,
  pscCodes,
  coreCompetencies,
  pastPerformance,
  differentiators,
} from '../data/siteData';

export default function generateCapabilityPDF() {
  const doc = new jsPDF({ unit: 'in', format: 'letter' });
  const pageWidth = 8.5;
  const margin = 0.6;
  const contentWidth = pageWidth - margin * 2;
  const navy = [7, 22, 51];
  const gold = [186, 143, 47];
  const white = [255, 255, 255];
  const gray = [100, 100, 100];

  let y = 0;

  // Header band
  doc.setFillColor(...navy);
  doc.rect(0, 0, pageWidth, 1.1, 'F');
  doc.setFillColor(...gold);
  doc.rect(0, 1.1, pageWidth, 0.05, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...white);
  doc.text(company.name.toUpperCase(), margin, 0.55);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text('CAPABILITY STATEMENT', margin, 0.8);

  doc.setFontSize(8);
  doc.text(
    `WOSB | EDWOSB | UEI: ${company.uei} | CAGE: ${company.cage}`,
    margin,
    1.0
  );

  y = 1.35;

  // About
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...navy);
  doc.text('ABOUT', margin, y);
  y += 0.08;
  doc.setFillColor(...gold);
  doc.rect(margin, y, 0.8, 0.03, 'F');
  y += 0.2;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...gray);
  const aboutLines = doc.splitTextToSize(company.shortDescription, contentWidth);
  doc.text(aboutLines, margin, y);
  y += aboutLines.length * 0.15 + 0.15;

  // Core Competencies
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...navy);
  doc.text('CORE COMPETENCIES', margin, y);
  y += 0.08;
  doc.setFillColor(...gold);
  doc.rect(margin, y, 0.8, 0.03, 'F');
  y += 0.2;
  doc.setFontSize(8.5);
  coreCompetencies.forEach((comp) => {
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...navy);
    doc.text(`•  ${comp.title}`, margin + 0.1, y);
    y += 0.15;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...gray);
    const lines = doc.splitTextToSize(comp.summary, contentWidth - 0.2);
    doc.text(lines, margin + 0.2, y);
    y += lines.length * 0.14 + 0.08;
  });
  y += 0.05;

  // Two-column section: NAICS/PSC and Past Performance
  const colWidth = (contentWidth - 0.3) / 2;
  const leftX = margin;
  const rightX = margin + colWidth + 0.3;
  let yLeft = y;
  let yRight = y;

  // Left column: NAICS & PSC
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...navy);
  doc.text('NAICS CODES', leftX, yLeft);
  yLeft += 0.08;
  doc.setFillColor(...gold);
  doc.rect(leftX, yLeft, 0.6, 0.03, 'F');
  yLeft += 0.2;
  doc.setFontSize(8.5);
  naicsCodes.forEach((n) => {
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...navy);
    doc.text(n.code, leftX, yLeft);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...gray);
    const desc = doc.splitTextToSize(n.description, colWidth - 0.55);
    doc.text(desc, leftX + 0.5, yLeft);
    yLeft += desc.length * 0.13 + 0.08;
  });
  yLeft += 0.1;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...navy);
  doc.text('PSC CODES', leftX, yLeft);
  yLeft += 0.08;
  doc.setFillColor(...gold);
  doc.rect(leftX, yLeft, 0.6, 0.03, 'F');
  yLeft += 0.2;
  doc.setFontSize(8.5);
  pscCodes.forEach((p) => {
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...navy);
    doc.text(p.code, leftX, yLeft);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...gray);
    doc.text(p.description, leftX + 0.5, yLeft);
    yLeft += 0.16;
  });

  // Right column: Past Performance
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...navy);
  doc.text('PAST PERFORMANCE', rightX, yRight);
  yRight += 0.08;
  doc.setFillColor(...gold);
  doc.rect(rightX, yRight, 0.6, 0.03, 'F');
  yRight += 0.2;
  doc.setFontSize(8.5);
  pastPerformance.slice(0, 3).forEach((pp) => {
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...navy);
    const titleLines = doc.splitTextToSize(pp.title, colWidth);
    doc.text(titleLines, rightX, yRight);
    yRight += titleLines.length * 0.13 + 0.02;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...gray);
    doc.text(`${pp.agency} | ${pp.role}`, rightX, yRight);
    yRight += 0.14;
    const outcomeLines = doc.splitTextToSize(pp.outcome, colWidth);
    doc.text(outcomeLines, rightX, yRight);
    yRight += outcomeLines.length * 0.13 + 0.12;
  });

  // Footer band
  const footerY = 10.2;
  doc.setFillColor(...navy);
  doc.rect(0, footerY, pageWidth, 0.8, 'F');
  doc.setFillColor(...gold);
  doc.rect(0, footerY, pageWidth, 0.04, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...white);
  doc.text(company.name, margin, footerY + 0.3);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  const footerInfo = [
    `${company.phone}  |  ${company.email}`,
    company.address.full,
    `UEI: ${company.uei}  |  CAGE: ${company.cage}`,
  ];
  doc.text(footerInfo.join('  |  '), margin, footerY + 0.5);

  const certText = certifications
    .filter((c) => c.verified)
    .map((c) => c.abbrev)
    .join(' | ');
  doc.setTextColor(...gold);
  doc.text(certText, pageWidth - margin, footerY + 0.3, { align: 'right' });

  doc.save('Ridge-Project-Services-Capability-Statement.pdf');
}
