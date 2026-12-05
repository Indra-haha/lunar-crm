import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { connectToDatabase, db } from '@/lib/db';
import { supportTickets, orders, customers, messageTemplates, TicketCategory, TicketStatus } from '@/lib/schema';
import { eq, or, ilike, desc } from 'drizzle-orm';
import { maskPhone } from '@/lib/formatters';

const categoryMap: Record<TicketCategory, string> = {
  CATEGORY_A: 'Kategori A: Cacat Fisik / Salah Cetak',
  CATEGORY_B: 'Kategori B: Keterlambatan Ekspedisi',
  CATEGORY_C: 'Kategori C: Pertanyaan Teknis / Status',
};

export const dynamic = 'force-dynamic';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectToDatabase();
    const { id } = await params;
    const cleanQuery = decodeURIComponent(id).trim();

    if (!cleanQuery) {
      return NextResponse.json({ error: 'Masukkan kode tiket atau kode pesanan.' }, { status: 400 });
    }

    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(cleanQuery);
    const searchTerm = `%${cleanQuery}%`;

    // Accept a ticket code (#LUN-TK-xxx), an order code (#LUN-ORD-xxx), or a ticket UUID
    const whereClause = isUuid
      ? or(
          ilike(supportTickets.ticketCode, searchTerm),
          ilike(orders.orderCode, searchTerm),
          eq(supportTickets.id, cleanQuery)
        )
      : or(
          ilike(supportTickets.ticketCode, searchTerm),
          ilike(orders.orderCode, searchTerm)
        );

    const [row] = await db
      .select({
        ticket: supportTickets,
        order: {
          id: orders.id,
          orderCode: orders.orderCode,
          productName: orders.productName,
          variantName: orders.variantName,
          batchName: orders.batchName,
        },
        customer: {
          id: customers.id,
          fullName: customers.fullName,
          phone: customers.phone,
        },
      })
      .from(supportTickets)
      .leftJoin(orders, eq(supportTickets.orderId, orders.id))
      .leftJoin(customers, eq(orders.customerId, customers.id))
      .where(whereClause)
      .orderBy(desc(supportTickets.createdAt))
      .limit(1);

    if (!row) {
      const [matchedOrder] = await db
        .select({ orderCode: orders.orderCode })
        .from(orders)
        .where(ilike(orders.orderCode, searchTerm))
        .limit(1);

      if (matchedOrder) {
        return NextResponse.json(
          {
            error: `Pesanan ${matchedOrder.orderCode} ditemukan, tetapi belum ada tiket keluhan untuk pesanan ini. Silakan ajukan keluhan baru terlebih dahulu.`,
          },
          { status: 404 }
        );
      }

      return NextResponse.json(
        { error: 'Tiket tidak ditemukan. Periksa kembali kode tiket (#LUN-TK-...) atau kode pesanan (#LUN-ORD-...).' },
        { status: 404 }
      );
    }

    const maskedPhone = maskPhone(row.customer?.phone || '');

    const [template] = await db
      .select()
      .from(messageTemplates)
      .where(eq(messageTemplates.triggerKey, 'TINDAK_LANJUT_KOMPLAIN'))
      .limit(1);

    return NextResponse.json({
      id: row.ticket.id,
      ticketCode: row.ticket.ticketCode,
      orderCode: row.order?.orderCode || '-',
      productName: row.order?.productName || '-',
      variantName: row.order?.variantName || '-',
      customerName: row.customer?.fullName || 'Pelanggan',
      customerPhone: maskedPhone,
      maskedPhone,
      category: row.ticket.category,
      categoryLabel: categoryMap[row.ticket.category as TicketCategory] || row.ticket.category,
      issueDetail: row.ticket.issueDetail,
      status: row.ticket.status,
      assignedPIC: row.ticket.assignedPIC,
      resolvedAt: row.ticket.resolvedAt ? row.ticket.resolvedAt.toISOString() : null,
      createdAt: row.ticket.createdAt.toISOString(),
      updatedAt: row.ticket.updatedAt.toISOString(),
      waTemplate: {
        triggerKey: template?.triggerKey || 'TINDAK_LANJUT_KOMPLAIN',
        title: template?.title || 'Tindak Lanjut Komplain Pelanggan',
        content:
          template?.content ||
          'Halo kak {nama}, ini update terbaru dari tim Lunarchivve untuk tiket keluhan {ticket_code} (pesanan {order_id}). Status tiket Anda saat ini: {status_label}. {catatan_status} PIC penanggung jawab: {pic}. Terima kasih 🙏',
      },
    });
  } catch (err) {
    console.error('API GET /api/support/[id] error:', err);
    return NextResponse.json({ error: 'Gagal mencari tiket', details: String(err) }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectToDatabase();
    const { id } = await params;
    const data = await request.json();

    const updateFields: Record<string, unknown> = {
      updatedAt: new Date(),
    };

    if (data.status !== undefined) {
      updateFields.status = data.status as TicketStatus;
      if (data.status === 'RESOLVED') {
        updateFields.resolvedAt = new Date();
      }
    }
    if (data.assignedPIC !== undefined) {
      updateFields.assignedPIC = String(data.assignedPIC).trim();
    }

    const [updated] = await db
      .update(supportTickets)
      .set(updateFields)
      .where(eq(supportTickets.id, id))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: 'Tiket tidak ditemukan.' }, { status: 404 });
    }

    try {
      revalidatePath('/support');
      revalidatePath('/dashboard');
    } catch {
      // fallback
    }

    return NextResponse.json({ success: true, status: updated.status, ticket: { ...updated, _id: updated.id } });
  } catch (err) {
    console.error('API PATCH /api/support/[id] error:', err);
    return NextResponse.json({ error: 'Gagal memperbarui tiket', details: String(err) }, { status: 500 });
  }
}
