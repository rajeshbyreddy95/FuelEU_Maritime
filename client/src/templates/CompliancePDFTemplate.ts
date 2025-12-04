import jsPDF from 'jspdf';

interface ComplianceReport {
  shipId: string;
  year: number;
  actualIntensity: number;
  targetIntensity: number;
  cbValue: number;
  penalty: number | null;
}

interface PDFMetrics {
  totalEnergy: number;
  avgIntensity: number;
  totalSurplus: number;
  totalDeficit: number;
  compliantCount: number;
  nonCompliantCount: number;
  totalShips: number;
}

export class CompliancePDFTemplate {
  private doc: jsPDF;
  private pageHeight: number;
  private pageWidth: number;
  private margin: number;
  private contentWidth: number;
  private currentY: number;

  constructor() {
    this.doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    this.pageHeight = this.doc.internal.pageSize.getHeight();
    this.pageWidth = this.doc.internal.pageSize.getWidth();
    this.margin = 20;
    this.contentWidth = this.pageWidth - 2 * this.margin;
    this.currentY = this.margin;
  }

  /**
   * Generate complete PDF report
   */
  generate(reportData: ComplianceReport[], metrics: PDFMetrics): jsPDF {
    this.addHeader();
    this.addExecutiveSummary(metrics);
    this.addKeyMetrics(metrics);
    this.addDetailedTable(reportData);
    this.addFooter();
    return this.doc;
  }

  /**
   * Add beautiful header with gradient effect simulation
   */
  private addHeader(): void {
    // Background color block
    this.doc.setFillColor(12, 74, 110);
    this.doc.rect(0, 0, this.pageWidth, 45, 'F');

    // Accent stripe
    this.doc.setFillColor(14, 165, 233);
    this.doc.rect(0, 40, this.pageWidth, 5, 'F');

    // Title
    this.doc.setFontSize(32);
    this.doc.setTextColor(255, 255, 255);
    this.doc.setFont('helvetica', 'bold');
    this.doc.text('FuelEU Maritime', this.margin, 20);

    // Subtitle
    this.doc.setFontSize(14);
    this.doc.setTextColor(14, 165, 233);
    this.doc.text('Compliance Report', this.margin, 28);

    // Timestamp
    this.doc.setFontSize(9);
    this.doc.setTextColor(200, 200, 200);
    this.doc.setFont('helvetica', 'normal');
    this.doc.text(
      `Generated: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}`,
      this.pageWidth - this.margin - 60,
      30
    );

    this.currentY = 55;
  }

  /**
   * Add executive summary with professional cards
   */
  private addExecutiveSummary(metrics: PDFMetrics): void {
    this.ensureSpace(50);

    // Section title with underline
    this.doc.setFontSize(16);
    this.doc.setTextColor(12, 74, 110);
    this.doc.setFont('helvetica', 'bold');
    this.doc.text('Executive Summary', this.margin, this.currentY);
    this.currentY += 2;

    // Underline
    this.doc.setDrawColor(14, 165, 233);
    this.doc.setLineWidth(0.8);
    this.doc.line(this.margin, this.currentY, this.margin + 60, this.currentY);
    this.currentY += 8;

    // Summary cards in 2x2 grid
    const cardWidth = (this.contentWidth - 4) / 2;
    const cardHeight = 20;
    const cards = [
      {
        label: 'Total Ships',
        value: metrics.totalShips.toString(),
        color: [14, 165, 233] as [number, number, number],
        icon: '⚓',
      },
      {
        label: 'Compliant',
        value: metrics.compliantCount.toString(),
        color: [16, 185, 129] as [number, number, number],
        icon: '✓',
      },
      {
        label: 'Non-Compliant',
        value: metrics.nonCompliantCount.toString(),
        color: [239, 68, 68] as [number, number, number],
        icon: '✕',
      },
      {
        label: 'Avg Intensity',
        value: `${metrics.avgIntensity.toFixed(2)}`,
        color: [59, 130, 246] as [number, number, number],
        icon: '📊',
      },
    ];

    cards.forEach((card, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const xCard = this.margin + col * (cardWidth + 4);
      const yCard = this.currentY + row * (cardHeight + 4);

      // Card background
      this.doc.setFillColor(card.color[0], card.color[1], card.color[2]);
      this.doc.setFillColor(245, 248, 250);
      this.doc.rect(xCard, yCard, cardWidth, cardHeight, 'F');

      // Card border
      this.doc.setDrawColor(card.color[0], card.color[1], card.color[2]);
      this.doc.setLineWidth(0.5);
      this.doc.rect(xCard, yCard, cardWidth, cardHeight);

      // Icon
      this.doc.setFontSize(16);
      this.doc.setTextColor(card.color[0], card.color[1], card.color[2]);
      this.doc.text(card.icon, xCard + 3, yCard + 7);

      // Label
      this.doc.setFontSize(8);
      this.doc.setTextColor(100, 116, 139);
      this.doc.setFont('helvetica', 'normal');
      this.doc.text(card.label, xCard + 10, yCard + 5);

      // Value
      this.doc.setFontSize(14);
      this.doc.setTextColor(12, 74, 110);
      this.doc.setFont('helvetica', 'bold');
      this.doc.text(card.value, xCard + 10, yCard + 13);
    });

    this.currentY += 50;
  }

  /**
   * Add key metrics table with alternating colors
   */
  private addKeyMetrics(metrics: PDFMetrics): void {
    this.ensureSpace(45);

    // Section title
    this.doc.setFontSize(16);
    this.doc.setTextColor(12, 74, 110);
    this.doc.setFont('helvetica', 'bold');
    this.doc.text('Key Performance Indicators', this.margin, this.currentY);
    this.currentY += 2;

    // Underline
    this.doc.setDrawColor(14, 165, 233);
    this.doc.setLineWidth(0.8);
    this.doc.line(this.margin, this.currentY, this.margin + 80, this.currentY);
    this.currentY += 8;

    const metricsData = [
      { label: 'Total Energy in Scope', value: `${metrics.totalEnergy.toLocaleString()} MJ` },
      { label: 'Average GHG Intensity', value: `${metrics.avgIntensity.toFixed(2)} gCO₂e/MJ` },
      { label: 'Target GHG Intensity', value: '89.3368 gCO₂e/MJ' },
      { label: 'Total Surplus Credits', value: `+${metrics.totalSurplus}` },
      { label: 'Total Deficit Credits', value: `-${metrics.totalDeficit}` },
    ];

    const colWidth = this.contentWidth / 2;

    metricsData.forEach((metric, idx) => {
      const isEven = idx % 2 === 0;
      const row = Math.floor(idx / 2);
      const col = idx % 2;

      // Background
      if (isEven) {
        this.doc.setFillColor(240, 249, 255);
        this.doc.rect(
          this.margin + col * colWidth,
          this.currentY + row * 6,
          colWidth,
          6,
          'F'
        );
      }

      // Border every other row
      if (col === 1) {
        this.doc.setDrawColor(14, 165, 233);
        this.doc.setLineWidth(0.1);
        this.doc.line(
          this.margin + colWidth,
          this.currentY + row * 6,
          this.margin + colWidth,
          this.currentY + row * 6 + 6
        );
      }

      // Label
      this.doc.setFontSize(9);
      this.doc.setTextColor(71, 85, 105);
      this.doc.setFont('helvetica', 'normal');
      this.doc.text(metric.label, this.margin + col * colWidth + 2, this.currentY + row * 6 + 4);

      // Value
      const valueColor = metric.value.includes('+') ? [16, 185, 129] : metric.value.includes('-') ? [239, 68, 68] : [59, 130, 246];
      this.doc.setTextColor(valueColor[0], valueColor[1], valueColor[2]);
      this.doc.setFont('helvetica', 'bold');
      this.doc.text(metric.value, this.margin + col * colWidth + colWidth - 40, this.currentY + row * 6 + 4);
    });

    this.currentY += 35;
  }

  /**
   * Add detailed compliance records table
   */
  private addDetailedTable(reportData: ComplianceReport[]): void {
    this.ensureSpace(50);

    // Section title
    this.doc.setFontSize(16);
    this.doc.setTextColor(12, 74, 110);
    this.doc.setFont('helvetica', 'bold');
    this.doc.text('Detailed Compliance Records', this.margin, this.currentY);
    this.currentY += 2;

    // Underline
    this.doc.setDrawColor(14, 165, 233);
    this.doc.setLineWidth(0.8);
    this.doc.line(this.margin, this.currentY, this.margin + 100, this.currentY);
    this.currentY += 6;

    // Table setup
    const tableHeaders = ['Ship ID', 'Year', 'Actual Int.', 'Target Int.', 'CB Value', 'Penalty'];
    const colWidths = [
      this.contentWidth * 0.15,
      this.contentWidth * 0.12,
      this.contentWidth * 0.18,
      this.contentWidth * 0.18,
      this.contentWidth * 0.15,
      this.contentWidth * 0.22,
    ];

    // Table header
    this.drawTableHeader(tableHeaders, colWidths);
    this.currentY += 7;

    // Table rows
    reportData.forEach((report, idx) => {
      if (this.currentY + 6 > this.pageHeight - this.margin - 10) {
        this.doc.addPage();
        this.currentY = this.margin;
        this.drawTableHeader(tableHeaders, colWidths);
        this.currentY += 7;
      }

      // Row background
      if (idx % 2 === 0) {
        this.doc.setFillColor(245, 248, 250);
        this.doc.rect(this.margin, this.currentY - 5, this.contentWidth, 6, 'F');
      }

      // Row border
      this.doc.setDrawColor(230, 240, 250);
      this.doc.setLineWidth(0.1);
      this.doc.line(this.margin, this.currentY + 1, this.pageWidth - this.margin, this.currentY + 1);

      // Row data
      this.drawTableRow(report, colWidths);
      this.currentY += 6;
    });

    this.currentY += 5;
  }

  /**
   * Draw table header with professional styling
   */
  private drawTableHeader(headers: string[], colWidths: number[]): void {
    // Header background
    this.doc.setFillColor(12, 74, 110);
    this.doc.rect(this.margin, this.currentY - 5, this.contentWidth, 7, 'F');

    // Header text
    this.doc.setFontSize(9);
    this.doc.setTextColor(255, 255, 255);
    this.doc.setFont('helvetica', 'bold');

    let xPos = this.margin;
    headers.forEach((header, idx) => {
      this.doc.text(header, xPos + 2, this.currentY);
      xPos += colWidths[idx];
    });
  }

  /**
   * Draw table row with data
   */
  private drawTableRow(report: ComplianceReport, colWidths: number[]): void {
    this.doc.setFontSize(8);
    this.doc.setFont('helvetica', 'normal');

    const rowData = [
      report.shipId,
      report.year.toString(),
      report.actualIntensity.toFixed(2),
      report.targetIntensity.toFixed(4),
      report.cbValue.toString(),
      report.penalty ? `€${report.penalty}` : 'Compliant',
    ];

    let xPos = this.margin;
    rowData.forEach((cell, idx) => {
      // Special formatting for CB Value
      if (idx === 4) {
        this.doc.setTextColor(report.cbValue >= 0 ? 16 : 239, report.cbValue >= 0 ? 185 : 68, report.cbValue >= 0 ? 129 : 68);
        this.doc.setFont('helvetica', 'bold');
      } else if (idx === 5) {
        this.doc.setTextColor(report.penalty ? 239 : 16, report.penalty ? 68 : 185, report.penalty ? 68 : 129);
        this.doc.setFont('helvetica', 'bold');
      } else {
        this.doc.setTextColor(71, 85, 105);
        this.doc.setFont('helvetica', 'normal');
      }

      this.doc.text(cell, xPos + 2, this.currentY);
      xPos += colWidths[idx];
    });

    this.doc.setTextColor(0, 0, 0);
  }

  /**
   * Add footer with compliance info
   */
  private addFooter(): void {
    const footerY = this.pageHeight - this.margin + 5;

    // Footer background
    this.doc.setFillColor(245, 248, 250);
    this.doc.rect(0, this.pageHeight - this.margin, this.pageWidth, this.margin, 'F');

    // Border line
    this.doc.setDrawColor(14, 165, 233);
    this.doc.setLineWidth(0.5);
    this.doc.line(0, this.pageHeight - this.margin, this.pageWidth, this.pageHeight - this.margin);

    // Footer text
    this.doc.setFontSize(8);
    this.doc.setTextColor(100, 116, 139);
    this.doc.setFont('helvetica', 'normal');
    this.doc.text('Official FuelEU Maritime Compliance Report', this.margin, footerY);
    this.doc.text('Compliant with EU 2023/1805 Regulation', this.margin, footerY + 4);

    // Page number
    this.doc.setFontSize(7);
    this.doc.text(
      `Page ${this.doc.internal.pages.length - 1} of ${this.doc.internal.pages.length - 1}`,
      this.pageWidth - this.margin - 20,
      footerY + 4
    );
  }

  /**
   * Ensure there's enough space for content, add new page if needed
   */
  private ensureSpace(requiredSpace: number): void {
    if (this.currentY + requiredSpace > this.pageHeight - this.margin - 10) {
      this.doc.addPage();
      this.currentY = this.margin;
    }
  }

  /**
   * Save the PDF
   */
  save(filename: string): void {
    this.doc.save(filename);
  }

  /**
   * Get the PDF object for further processing
   */
  getPDF(): jsPDF {
    return this.doc;
  }
}
