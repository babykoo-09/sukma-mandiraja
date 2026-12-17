import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, ExternalLink, FilePlus2, MapPin, Phone } from 'lucide-react';
import { ResilientImage } from '../../components/ResilientImage';
import { UmkmLayout } from '../../components/UmkmLayout';
import { useAuth } from '../../context/AuthContext';
import { usePortalData } from '../../context/PortalDataContext';
import { EXPORT_CHECKLIST_ITEMS, calculateReadinessScore } from '../../data/checklist';
import { CATEGORY_LABELS, FACILITATION_STATUS_ORDER } from '../../data/translations';
import type { FacilitationStatus } from '../../types';

const TRACKER_STEPS: FacilitationStatus[] = [
  'Draft',
  'Diajukan',
  'Review Kurator',
  'Perlu Revisi',
  'Layak Agregasi',
  'Terkoneksi Buyer',
];

function statusStyle(status: FacilitationStatus): string {
  switch (status) {
    case 'Terkoneksi Buyer':
    case 'Layak Agregasi':
      return 'bg-[#dcf0e4] text-[#16422e]';
    case 'Perlu Revisi':
      return 'bg-[#fdf1ed] text-[#b44c2e]';
    case 'Review Kurator':
    case 'Diajukan':
      return 'bg-[#172922] text-white';
    default:
      return 'bg-[#e4e7de] text-[#18241f]';
  }
}

export function UmkmDashboardPage() {
  const { currentUmkmId } = useAuth();
  const { umkms, products, tickets } = usePortalData();

  const umkm = umkms.find((u) => u.id === currentUmkmId) || umkms[0];
  const myProducts = products.filter((p) => p.umkmId === umkm.id);
  const myTickets = tickets.filter((t) => t.umkmId === umkm.id);

  const score = calculateReadinessScore(umkm.checklist.completedIds);
  const completedCount = umkm.checklist.completedIds.length;
  const totalCount = EXPORT_CHECKLIST_ITEMS.length;
  const requestedCount = umkm.checklist.facilitationRequestedIds.length;

  return (
    <UmkmLayout>
      <div className="space-y-5 sm:space-y-8">
        {/* Profile + Readiness Score Split */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-12">
          <section className="rounded-[20px] border border-[#e4e7de] bg-white/95 p-4 sm:rounded-[32px] sm:p-8 md:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold text-[#56615b] sm:text-[12px]">
                  Profil Usaha Terdaftar
                </p>
                <h1 className="mt-0.5 font-display text-[19px] font-bold leading-[1.2] tracking-[-0.4px] text-[#18241f] sm:mt-1 sm:text-[28px] sm:tracking-[-1.2px]">
                  {umkm.businessName}
                </h1>
              </div>
              <span className="rounded-full bg-[#f3f4ef] px-2.5 py-1 text-[11px] font-bold text-[#235c45] sm:px-3 sm:text-[12px]">
                {CATEGORY_LABELS[umkm.mainCategory].id}
              </span>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-[#d8dcd3] pt-3.5 text-[13px] sm:mt-6 sm:gap-4 sm:pt-5 sm:text-[14px]">
              <div>
                <dt className="text-[11px] font-medium text-[#56615b] sm:text-[12px]">
                  Pemilik Usaha
                </dt>
                <dd className="mt-0.5 font-semibold text-[#18241f]">{umkm.ownerName}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium text-[#56615b] sm:text-[12px]">
                  Desa Sentra
                </dt>
                <dd className="mt-0.5 inline-flex items-center gap-1 font-semibold text-[#18241f]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#235c45]" />
                  <span>Desa {umkm.village}</span>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium text-[#56615b] sm:text-[12px]">
                  Kontak WhatsApp
                </dt>
                <dd className="mt-0.5 inline-flex items-center gap-1 font-semibold text-[#18241f] tabular-nums">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#56615b]" />
                  <span>{umkm.phone}</span>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium text-[#56615b] sm:text-[12px]">
                  Tahun Berdiri
                </dt>
                <dd className="mt-0.5 font-semibold text-[#18241f] tabular-nums">
                  {umkm.establishedYear}
                </dd>
              </div>
            </dl>
          </section>

          {/* Export Readiness Scorecard */}
          <section className="flex flex-col justify-between rounded-[20px] border border-[#e4e7de] bg-[#f3f4ef]/95 p-4 sm:rounded-[32px] sm:p-8 md:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold text-[#56615b] sm:text-[12px]">
                  Skor Kesiapan Ekspor
                </p>
                <span className="text-[11px] font-bold text-[#18241f] tabular-nums sm:text-[12px]">
                  {completedCount}/{totalCount} Kriteria
                </span>
              </div>
              <div className="mt-1.5 flex flex-wrap items-baseline gap-2 sm:mt-2 sm:gap-2.5">
                <span className="font-display text-[28px] font-bold leading-[1.1] tracking-[-0.6px] text-[#235c45] tabular-nums sm:text-[44px] sm:tracking-[-0.8px]">
                  {score}%
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#16422e] sm:px-3 sm:py-1 sm:text-[12px]">
                  {score >= 85
                    ? 'Siap Kurasi Ekspor'
                    : score >= 50
                      ? 'Pendampingan Tahap 2'
                      : 'Tahap Fondasi'}
                </span>
              </div>

              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#e4e7de] sm:mt-4 sm:h-3">
                <div
                  className="h-full rounded-full bg-[#235c45] transition-all duration-300"
                  style={{ width: `${score}%` }}
                />
              </div>

              <p className="mt-2.5 text-[12.5px] leading-[1.45] text-[#38433d] sm:mt-3 sm:text-[13px]">
                {requestedCount > 0 ? (
                  <>
                    Anda menandai <strong className="text-[#18241f] tabular-nums">{requestedCount}</strong>{' '}
                    item untuk bantuan fasilitasi kecamatan.
                  </>
                ) : (
                  'Tinjau ulang checklist untuk menandai dokumen yang membutuhkan pendampingan.'
                )}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
              <Link
                to="/umkm/checklist"
                className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-[14px] bg-[#235c45] px-3.5 text-[12.5px] font-bold text-white hover:bg-[#194734] sm:h-10 sm:rounded-[16px] sm:px-4 sm:text-[14px] whitespace-nowrap"
              >
                <span>Update Checklist</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Link>
              <Link
                to="/umkm/apply"
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[14px] bg-[#e4e7de] px-3.5 text-[12.5px] font-bold text-[#18241f] hover:bg-[#ced4c6] sm:h-10 sm:rounded-[16px] sm:px-4 sm:text-[14px] whitespace-nowrap"
              >
                <FilePlus2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>Ajukan</span>
              </Link>
            </div>
          </section>
        </div>

        {/* Status Tracker Pengajuan Fasilitasi */}
        <section className="rounded-[20px] border border-[#e4e7de] bg-white/95 p-4 sm:rounded-[32px] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#d8dcd3] pb-3.5 sm:gap-3 sm:pb-5">
            <div>
              <h2 className="font-display text-[17px] font-semibold leading-[1.25] text-[#18241f] sm:text-[22px]">
                Status Tracker Pengajuan Fasilitasi
              </h2>
              <p className="mt-0.5 text-[12.5px] text-[#56615b] sm:mt-1 sm:text-[14px]">
                Pantau tahapan kurasi produk dari pengajuan hingga koneksi buyer.
              </p>
            </div>
            <Link
              to="/umkm/apply"
              className="inline-flex h-10 items-center gap-1.5 rounded-[16px] bg-[#e4e7de] px-4 text-[13px] font-bold text-[#18241f] hover:bg-[#ced4c6] sm:text-[14px]"
            >
              <FilePlus2 className="h-4 w-4" />
              <span>Buat Pengajuan</span>
            </Link>
          </div>

          <div className="mt-5 space-y-4">
            {myTickets.length === 0 ? (
              <div className="rounded-[16px] bg-[#f3f4ef] p-6 text-center sm:p-8">
                <p className="text-[15px] font-semibold text-[#18241f]">
                  Belum ada pengajuan fasilitasi ekspor.
                </p>
                <Link
                  to="/umkm/apply"
                  className="mt-4 inline-flex h-10 items-center gap-1.5 rounded-[16px] bg-[#235c45] px-5 text-[14px] font-bold text-white hover:bg-[#194734]"
                >
                  Ajukan Fasilitasi Pertama
                </Link>
              </div>
            ) : (
              myTickets.map((ticket) => {
                const currentIdx = FACILITATION_STATUS_ORDER.indexOf(ticket.status);

                return (
                  <div key={ticket.id} className="rounded-[16px] border border-[#e4e7de] bg-[#f3f4ef] p-4 sm:p-5">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 text-[12px] font-medium text-[#56615b]">
                          <span className="font-bold text-[#18241f] tabular-nums">
                            {ticket.ticketCode}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{ticket.targetMarket}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{ticket.updatedAt}</span>
                        </div>
                        <h3 className="mt-1 font-display text-[16px] font-semibold text-[#18241f] sm:text-[18px]">
                          {ticket.productName.id}
                        </h3>
                      </div>

                      <span
                        className={`self-start rounded-full px-3 py-1 text-[12px] font-bold whitespace-nowrap ${statusStyle(
                          ticket.status
                        )}`}
                      >
                        {ticket.status}
                      </span>
                    </div>

                    {/* Numbered 2x3 step grid on mobile, 6-up on desktop */}
                    <div className="mt-4 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
                      {TRACKER_STEPS.map((step, idx) => {
                        const isCurrent = ticket.status === step;
                        const isPast =
                          ticket.status === 'Perlu Revisi' ? idx < 2 : idx < currentIdx;

                        return (
                          <div
                            key={step}
                            className={`rounded-[12px] px-2.5 py-2 text-[11px] sm:rounded-[16px] sm:px-3 sm:text-[12px] ${
                              isCurrent
                                ? step === 'Perlu Revisi'
                                  ? 'bg-[#b44c2e] font-bold text-white'
                                  : 'bg-[#172922] font-bold text-white'
                                : isPast
                                  ? 'bg-[#dcf0e4] font-bold text-[#16422e]'
                                  : 'bg-white font-medium text-[#7a847c]'
                            }`}
                          >
                            <span className="block truncate tabular-nums">
                              {idx + 1}. {step}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {ticket.curatorNote && (
                      <div className="mt-3 rounded-[14px] bg-white px-3.5 py-2.5 text-[13px] leading-[1.45] text-[#38433d] sm:px-4 sm:py-3">
                        <strong className="text-[#18241f]">Catatan Kurator: </strong>
                        {ticket.curatorNote}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* Produk Milik UMKM */}
        <section className="rounded-[20px] border border-[#e4e7de] bg-white/95 p-4 sm:rounded-[32px] sm:p-8">
          <h2 className="font-display text-[17px] font-semibold text-[#18241f] sm:text-[22px]">
            Daftar Produk Terdaftar ({myProducts.length})
          </h2>
          <p className="mt-0.5 text-[12.5px] text-[#56615b] sm:mt-1 sm:text-[14px]">
            Produk berstatus Tayang Global tampil langsung di Katalog B2B Publik.
          </p>

          <div className="mt-4 divide-y divide-[#d8dcd3] sm:mt-5">
            {myProducts.map((product) => (
              <div
                key={product.id}
                className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center sm:gap-4"
              >
                <div className="flex items-start gap-3.5 sm:items-center sm:gap-4">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-[12px] bg-[#f3f4ef] sm:h-16 sm:w-16 sm:rounded-[16px]">
                    <ResilientImage
                      src={product.imageUrl}
                      alt={product.name.id}
                      aspectClass="h-full w-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-[12px] text-[#56615b]">
                      <span>{CATEGORY_LABELS[product.category].id}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">MOQ: {product.specs.moq.id}</span>
                    </div>
                    <h3 className="mt-0.5 font-display text-[15px] font-semibold text-[#18241f] sm:text-[16px]">
                      {product.name.id}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-3 pl-[68px] sm:pl-0">
                  {product.isPublishedGlobal ? (
                    <>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dcf0e4] px-3 py-1 text-[12px] font-bold text-[#16422e]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Tayang Global</span>
                      </span>
                      <Link
                        to={`/catalog/${product.slug}`}
                        className="inline-flex items-center gap-1 text-[13px] font-bold text-[#235c45] hover:underline whitespace-nowrap"
                      >
                        <span>Lihat</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    </>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3f4ef] px-3 py-1 text-[12px] font-bold text-[#56615b]">
                      <Clock className="h-3.5 w-3.5" />
                      <span>Menunggu Kurasi</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </UmkmLayout>
  );
}
