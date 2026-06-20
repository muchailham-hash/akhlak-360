import { NextResponse } from 'next/server';
import ExcelJS from 'exceljs';
import { PrismaClient, Prisma } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { format, supervisorId, userId } = await request.json();
    
    if (format === 'excel') {
      let whereClause: Prisma.AssessmentReportWhereInput = {};
      if (supervisorId) {
        whereClause.user = {
          supervisor_id: parseInt(supervisorId)
        };
      }

      const reports = await prisma.assessmentReport.findMany({
        where: whereClause,
        include: { user: true, period: true },
        orderBy: { final_score: 'desc' }
      });

      const workbook = new ExcelJS.Workbook();
      const sheet = workbook.addWorksheet('Rekap Laporan');
      
      sheet.columns = [
        { header: 'No', key: 'no', width: 5 },
        { header: 'Nama Karyawan', key: 'name', width: 30 },
        { header: 'Divisi/Dept', key: 'dept', width: 20 },
        { header: 'Amanah', key: 'amanah', width: 10 },
        { header: 'Kompeten', key: 'kompeten', width: 10 },
        { header: 'Harmonis', key: 'harmonis', width: 10 },
        { header: 'Loyal', key: 'loyal', width: 10 },
        { header: 'Adaptif', key: 'adaptif', width: 10 },
        { header: 'Kolaboratif', key: 'kolaboratif', width: 10 },
        { header: 'Skor Akhir', key: 'score', width: 15 },
        { header: 'Periode', key: 'period', width: 20 },
      ];
      
      reports.forEach((r, idx) => {
        const scores: any = typeof r.scores_breakdown === 'string' ? JSON.parse(r.scores_breakdown) : (r.scores_breakdown || {});
        sheet.addRow({
          no: idx + 1,
          name: r.user?.name || 'Unknown',
          dept: r.user?.department || '-',
          amanah: scores['Amanah'] ? Number(scores['Amanah']).toFixed(1) : '-',
          kompeten: scores['Kompeten'] ? Number(scores['Kompeten']).toFixed(1) : '-',
          harmonis: scores['Harmonis'] ? Number(scores['Harmonis']).toFixed(1) : '-',
          loyal: scores['Loyal'] ? Number(scores['Loyal']).toFixed(1) : '-',
          adaptif: scores['Adaptif'] ? Number(scores['Adaptif']).toFixed(1) : '-',
          kolaboratif: scores['Kolaboratif'] ? Number(scores['Kolaboratif']).toFixed(1) : '-',
          score: r.final_score.toFixed(2),
          period: r.period?.name || '-'
        });
      });

      const buffer = await workbook.xlsx.writeBuffer();

      return new NextResponse(buffer, {
        headers: {
          'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'Content-Disposition': 'attachment; filename="laporan.xlsx"',
        }
      });
    } else if (format === 'pdf') {
      const { PDFDocument, rgb, StandardFonts } = await import('pdf-lib');
      let whereClause: Prisma.AssessmentReportWhereInput = {};
      if (supervisorId) {
        whereClause.user = { supervisor_id: parseInt(supervisorId) };
      }
      if (userId) {
        whereClause.user_id = parseInt(userId);
      }

      const reports = await prisma.assessmentReport.findMany({
        where: whereClause,
        include: { user: true, period: true },
        orderBy: { final_score: 'desc' }
      });

      const pdfDoc = await PDFDocument.create();
      const page = pdfDoc.addPage([600, 800]);
      const { width, height } = page.getSize();
      
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
      
      if (userId && reports.length > 0) {
        // INDIVIDUAL REPORT LAYOUT
        const r = reports[0];
        const scores: any = typeof r.scores_breakdown === 'string' ? JSON.parse(r.scores_breakdown) : (r.scores_breakdown || {});
        
        page.drawText('Rapor Kinerja AKHLAK Individual', { x: 50, y: height - 50, size: 18, font: boldFont, color: rgb(0, 0, 0) });
        page.drawText('Periode: ' + (r.period?.name || '-'), { x: 50, y: height - 70, size: 10, font: font });
        
        page.drawText('Nama: ' + (r.user?.name || '-'), { x: 50, y: height - 100, size: 12, font: boldFont });
        page.drawText('NIK: ' + (r.user?.nik || '-'), { x: 50, y: height - 115, size: 12, font: font });
        page.drawText('Divisi: ' + (r.user?.department || '-'), { x: 50, y: height - 130, size: 12, font: font });

        page.drawText('Skor Keseluruhan: ' + r.final_score.toFixed(2), { x: 50, y: height - 160, size: 14, font: boldFont });

        page.drawText('Rincian Skor per Nilai AKHLAK:', { x: 50, y: height - 190, size: 12, font: boldFont });
        
        let yPos = height - 210;
        const akhlak = ['Amanah', 'Kompeten', 'Harmonis', 'Loyal', 'Adaptif', 'Kolaboratif'];
        akhlak.forEach(k => {
          page.drawText(k, { x: 50, y: yPos, size: 11, font: font });
          page.drawText(scores[k] ? Number(scores[k]).toFixed(2) : '-', { x: 200, y: yPos, size: 11, font: boldFont });
          yPos -= 20;
        });
      } else {
        // BULK REPORT LAYOUT
        page.drawText('Rekap Laporan Penilaian Kinerja', {
          x: 50,
          y: height - 50,
          size: 20,
          font: boldFont,
          color: rgb(0, 0, 0),
        });

        page.drawText('Periode Cetak: ' + new Date().toLocaleDateString('id-ID'), {
          x: 50,
          y: height - 70,
          size: 10,
          font: font,
        });

        let yPos = height - 110;
        page.drawText('No', { x: 40, y: yPos, size: 10, font: boldFont });
        page.drawText('Nama Karyawan', { x: 70, y: yPos, size: 10, font: boldFont });
        page.drawText('A', { x: 220, y: yPos, size: 10, font: boldFont });
        page.drawText('K', { x: 250, y: yPos, size: 10, font: boldFont });
        page.drawText('H', { x: 280, y: yPos, size: 10, font: boldFont });
        page.drawText('L', { x: 310, y: yPos, size: 10, font: boldFont });
        page.drawText('A', { x: 340, y: yPos, size: 10, font: boldFont });
        page.drawText('K', { x: 370, y: yPos, size: 10, font: boldFont });
        page.drawText('Akhir', { x: 400, y: yPos, size: 10, font: boldFont });
        page.drawText('Periode', { x: 450, y: yPos, size: 10, font: boldFont });

        yPos -= 10;
        page.drawLine({ start: { x: 40, y: yPos }, end: { x: 550, y: yPos }, thickness: 1 });
        yPos -= 20;

        reports.forEach((r, idx) => {
          if (yPos < 50) return; // Simple cutoff for MVP
          const scores: any = typeof r.scores_breakdown === 'string' ? JSON.parse(r.scores_breakdown) : (r.scores_breakdown || {});
          page.drawText(String(idx + 1), { x: 40, y: yPos, size: 9, font: font });
          page.drawText(String(r.user?.name || '-').substring(0,25), { x: 70, y: yPos, size: 9, font: font });
          page.drawText(scores['Amanah'] ? Number(scores['Amanah']).toFixed(1) : '-', { x: 220, y: yPos, size: 9, font: font });
          page.drawText(scores['Kompeten'] ? Number(scores['Kompeten']).toFixed(1) : '-', { x: 250, y: yPos, size: 9, font: font });
          page.drawText(scores['Harmonis'] ? Number(scores['Harmonis']).toFixed(1) : '-', { x: 280, y: yPos, size: 9, font: font });
          page.drawText(scores['Loyal'] ? Number(scores['Loyal']).toFixed(1) : '-', { x: 310, y: yPos, size: 9, font: font });
          page.drawText(scores['Adaptif'] ? Number(scores['Adaptif']).toFixed(1) : '-', { x: 340, y: yPos, size: 9, font: font });
          page.drawText(scores['Kolaboratif'] ? Number(scores['Kolaboratif']).toFixed(1) : '-', { x: 370, y: yPos, size: 9, font: font });
          page.drawText(r.final_score.toFixed(2), { x: 400, y: yPos, size: 9, font: boldFont });
          page.drawText(String(r.period?.name || '-').substring(0, 15), { x: 450, y: yPos, size: 9, font: font });
          yPos -= 20;
        });
      }

      const pdfBytes = await pdfDoc.save();

      return new NextResponse(Buffer.from(pdfBytes), {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': 'attachment; filename="laporan.pdf"',
        }
      });
    } else {
      return NextResponse.json({ error: 'Format not supported' }, { status: 400 });
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
