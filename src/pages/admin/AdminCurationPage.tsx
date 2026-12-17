import { useState } from 'react';
import { Check, Eye, EyeOff } from 'lucide-react';
import { AdminLayout } from '../../components/AdminLayout';
import { usePortalData } from '../../context/PortalDataContext';
import { EXPORT_CHECKLIST_ITEMS } from '../../data/checklist';
import { CATEGORY_LABELS, VILLAGES } from '../../data/translations';
import type { FacilitationStatus, FacilitationTicket, MandirajaVillage } from '../../types';

const STATUS_CHOICES: FacilitationStatus[] = [
  'Diajukan',
  'Review Kurator',
  'Perlu Revisi',
  'Layak Agregasi',
  'Terkoneksi Buyer',
];

function TicketReviewRow({ ticket }: { ticket: FacilitationTicket }) {
  const { products, updateTicketReview, toggleProductPublish } = usePortalData();
  const [draftStatus, setDraftStatus] = useState<FacilitationStatus>(ticket.status);
  const [draftNote, setDraftNote] = useState<string>(ticket.curatorNote);
  const [savedNotice, setSavedNotice] = useState(false);

  const product = products.find((p) => p.id === ticket.productId);
  const requestedLabels = EXPORT_CHECKLIST_ITEMS.filter((c) =>
    ticket.requestedChecklistIds.includes(c.id)
  ).map((c) => c.label.id);

  const handleSave = () => {
    updateTicketReview(ticket.id, draftStatus, draftNote);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="rounded-[20px] border border-[#e4e7de] bg-white/95 p-4 sm:rounded-[16px] sm:p-6">
      <div className="flex flex-col justify-between gap-3 border-b border-[#d8dcd3] pb-4 lg:flex-row lg:items-start">
        <div>
          <div className="flex flex-wrap items-center gap-1.5 text-[12px] text-[#56615b]">
            <span className="font-bold text-[#18241f] tabular-nums">{ticket.ticketCode}</span>
            <span aria-hidden="true">·</span>
            <span className="font-bold text-[#18241f]">Desa {ticket.village}</span>
            <span aria-hidden="true">·</span>
            <span>{ticket.umkmName}</span>
            <span aria-hidden="true">·</span>
            <span>{ticket.targetMarket}</span>
          </div>

          <h3 className="mt-1.5 font-display text-[16px] font-semibold text-[#18241f] sm:text-[18px]">
            {ticket.productName.id}
          </h3>

          {ticket.notes && (
            <p className="mt-1.5 text-[13px] leading-[1.45] text-[#38433d]">
              <strong className="text-[#18241f]">Catatan UMKM:</strong> {ticket.notes}
            </p>
          )}

          {requestedLabels.length > 0 && (
            <p className="mt-1.5 text-[12px] font-medium text-[#235c45] sm:text-[13px]">
              <strong>Fasilitasi Diminta:</strong> {requestedLabels.join(' · ')}
            </p>
          )}
        </div>

        {product && (
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => toggleProductPublish(product.id)}
              className={`inline-flex h-10 items-center gap-2 rounded-full px-4 text-[12px] font-bold transition-colors whitespace-nowrap ${
                product.isPublishedGlobal
                  ? 'bg-[#dcf0e4] text-[#16422e] hover:bg-[#c5e8d3]'
                  : 'bg-[#e4e7de] text-[#18241f] hover:bg-[#ced4c6]'
              }`}
            >
              {product.isPublishedGlobal ? (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  <span>Tayang Global: ON</span>
                </>
              ) : (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  <span>Tayang Global: OFF</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-3">
          <label className="mb-1.5 block text-[12px] font-bold text-[#18241f]">
            Status Kurasi Tiket
          </label>
          <select
            value={draftStatus}
            onChange={(e) => setDraftStatus(e.target.value as FacilitationStatus)}
            className="pin-input h-11 w-full px-3 text-[13px] font-bold"
          >
            {STATUS_CHOICES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-7">
          <label className="mb-1.5 block text-[12px] font-bold text-[#18241f]">
            Catatan Kurator Kecamatan
          </label>
          <input
            type="text"
            value={draftNote}
            onChange={(e) => setDraftNote(e.target.value)}
            placeholder="Isi arahan revisi, jadwal kurasi sampel, atau catatan agregasi..."
            className="pin-input h-11 w-full px-4 text-[14px]"
          />
        </div>

        <div className="lg:col-span-2">
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-[16px] bg-[#172922] px-4 text-[13px] font-bold text-white transition-colors hover:bg-[#235c45] whitespace-nowrap"
          >
            {savedNotice ? (
              <>
                <Check className="h-4 w-4" />
                <span>Tersimpan</span>
              </>
            ) : (
              <span>Simpan Review</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export function AdminCurationPage() {
  const { tickets, products, toggleProductPublish } = usePortalData();
  const [statusFilter, setStatusFilter] = useState<'all' | FacilitationStatus>('all');
  const [villageFilter, setVillageFilter] = useState<'all' | MandirajaVillage>('all');

  const filteredTickets = tickets.filter((t) => {
    if (statusFilter !== 'all' && t.status !== statusFilter) return false;
    if (villageFilter !== 'all' && t.village !== villageFilter) return false;
    return true;
  });

  return (
    <AdminLayout breadcrumb="Kurasi & Publikasi">
      <div className="space-y-5 sm:space-y-8">
        <div>
          <h1 className="font-display text-[19px] font-bold leading-[1.2] tracking-[-0.4px] text-[#18241f] sm:text-[28px] sm:tracking-[-1.2px]">
            Kurasi Pengajuan &amp; Kontrol Publikasi Katalog
          </h1>
          <p className="mt-1 text-[13px] text-[#38433d] sm:text-[15px]">
            Ubah status tiket fasilitasi, isi catatan kurator, dan kendalikan visibilitas produk di
            Katalog B2B Publik (<code className="text-[12px] sm:text-[13px]">isPublishedGlobal</code>).
          </p>
        </div>

        {/* Filter Chips: Horizontal scrollable rail on mobile */}
        <div className="flex flex-col gap-3 rounded-[16px] border border-[#e4e7de] bg-white/95 p-3.5 sm:flex-row sm:items-center sm:justify-between sm:p-4">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
            <button
              type="button"
              onClick={() => setStatusFilter('all')}
              className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-colors whitespace-nowrap shrink-0 sm:text-[13px] ${
                statusFilter === 'all'
                  ? 'bg-[#235c45] text-white'
                  : 'bg-[#f3f4ef] text-[#18241f] hover:bg-[#e4e7de]'
              }`}
            >
              Semua ({tickets.length})
            </button>
            {STATUS_CHOICES.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-colors whitespace-nowrap shrink-0 sm:text-[13px] ${
                  statusFilter === st
                    ? 'bg-[#235c45] text-white'
                    : 'bg-[#f3f4ef] text-[#18241f] hover:bg-[#e4e7de]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <select
            value={villageFilter}
            onChange={(e) => setVillageFilter(e.target.value as 'all' | MandirajaVillage)}
            className="h-10 rounded-full bg-[#f3f4ef] px-4 text-[13px] font-bold text-[#18241f] focus:outline-none focus:ring-2 focus:ring-[#235c45] shrink-0"
          >
            <option value="all">Semua Desa</option>
            {VILLAGES.map((v) => (
              <option key={v} value={v}>
                Desa {v}
              </option>
            ))}
          </select>
        </div>

        {/* Ticket Queue */}
        <section className="space-y-3.5 sm:space-y-4">
          <h2 className="font-display text-[17px] font-semibold text-[#18241f] sm:text-[22px]">
            Daftar Pengajuan Fasilitasi ({filteredTickets.length})
          </h2>

          {filteredTickets.length === 0 ? (
            <div className="rounded-[16px] border border-[#e4e7de] bg-white/95 p-6 text-center text-[13px] text-[#56615b] sm:p-8 sm:text-[14px]">
              Tidak ada tiket pengajuan yang cocok dengan filter saat ini.
            </div>
          ) : (
            <div className="space-y-3.5 sm:space-y-4">
              {filteredTickets.map((ticket) => (
                <TicketReviewRow key={ticket.id} ticket={ticket} />
              ))}
            </div>
          )}
        </section>

        {/* Master Product Publication: Mobile Cards + Desktop Table */}
        <section className="overflow-hidden rounded-[20px] border border-[#e4e7de] bg-white/95 sm:rounded-[32px]">
          <div className="border-b border-[#d8dcd3] px-4 py-3.5 sm:px-6 sm:py-5">
            <h2 className="font-display text-[17px] font-semibold text-[#18241f] sm:text-[22px]">
              Daftar Produk &amp; Sakelar Tayang ({products.length})
            </h2>
            <p className="mt-1 text-[12.5px] text-[#56615b] sm:text-[14px]">
              Hanya produk berstatus <strong>Tayang Global</strong> yang tampil di{' '}
              <code>/catalog</code>.
            </p>
          </div>

          {/* Mobile Card List */}
          <div className="divide-y divide-[#d8dcd3] md:hidden">
            {products.map((product) => (
              <div key={product.id} className="space-y-2.5 p-4">
                <div>
                  <p className="font-display text-[15px] font-semibold text-[#18241f]">
                    {product.name.id}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#56615b]">
                    {product.umkmName} · Desa {product.village}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#38433d]">
                    {CATEGORY_LABELS[product.category].id} · Legalitas:{' '}
                    {product.legalities.length > 0 ? product.legalities.join(', ') : 'Belum ada'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleProductPublish(product.id)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[12px] font-bold transition-colors ${
                    product.isPublishedGlobal
                      ? 'bg-[#dcf0e4] text-[#16422e]'
                      : 'bg-[#e4e7de] text-[#18241f]'
                  }`}
                >
                  {product.isPublishedGlobal ? (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      <span>Tayang Global</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      <span>Nonaktif / Kurasi</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-[#d8dcd3] bg-[#f3f4ef] text-[12px] font-bold text-[#56615b]">
                  <th className="px-6 py-3">Produk</th>
                  <th className="px-4 py-3">UMKM &amp; Desa</th>
                  <th className="px-4 py-3">Kategori</th>
                  <th className="px-4 py-3">Legalitas</th>
                  <th className="px-6 py-3 text-right">Status Tayang Global</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d8dcd3]">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-[#fbfbf9]">
                    <td className="px-6 py-3.5 font-semibold text-[#18241f]">{product.name.id}</td>
                    <td className="px-4 py-3.5 text-[13px] text-[#38433d] whitespace-nowrap">
                      {product.umkmName} · Desa {product.village}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-[#56615b] whitespace-nowrap">
                      {CATEGORY_LABELS[product.category].id}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-[#18241f]">
                      {product.legalities.length > 0 ? product.legalities.join(', ') : 'Belum ada'}
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => toggleProductPublish(product.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-colors whitespace-nowrap ${
                          product.isPublishedGlobal
                            ? 'bg-[#dcf0e4] text-[#16422e] hover:bg-[#c5e8d3]'
                            : 'bg-[#e4e7de] text-[#18241f] hover:bg-[#ced4c6]'
                        }`}
                      >
                        {product.isPublishedGlobal ? (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            <span>Tayang Global</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            <span>Nonaktif / Kurasi</span>
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AdminLayout>
  );
}
