import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AdminLayout } from '../../components/AdminLayout';
import { usePortalData } from '../../context/PortalDataContext';
import { EXPORT_CHECKLIST_ITEMS, calculateReadinessScore } from '../../data/checklist';
import { VILLAGES } from '../../data/translations';

export function AdminDashboardPage() {
  const { umkms, products, tickets, inquiries } = usePortalData();

  const publishedCount = products.filter((p) => p.isPublishedGlobal).length;
  const activeTickets = tickets.filter(
    (t) => t.status === 'Diajukan' || t.status === 'Review Kurator' || t.status === 'Perlu Revisi'
  ).length;

  const villageGapSummary = VILLAGES.map((village) => {
    const villageUmkms = umkms.filter((u) => u.village === village);
    const villageProducts = products.filter((p) => p.village === village);
    const publishedVillageProducts = villageProducts.filter((p) => p.isPublishedGlobal).length;

    const avgScore =
      villageUmkms.length > 0
        ? Math.round(
            villageUmkms.reduce(
              (sum, u) => sum + calculateReadinessScore(u.checklist.completedIds),
              0
            ) / villageUmkms.length
          )
        : 0;

    const missingMap = new Map<string, number>();
    villageUmkms.forEach((u) => {
      EXPORT_CHECKLIST_ITEMS.forEach((item) => {
        if (!u.checklist.completedIds.includes(item.id)) {
          missingMap.set(item.label.id, (missingMap.get(item.label.id) || 0) + 1);
        }
      });
    });

    const missingItems = Array.from(missingMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([label, count]) => `${label} (${count})`);

    return {
      village,
      umkmCount: villageUmkms.length,
      publishedCount: publishedVillageProducts,
      totalProducts: villageProducts.length,
      avgScore,
      missingItems,
    };
  });

  const districtMissingDocs = EXPORT_CHECKLIST_ITEMS.map((item) => {
    const missingCount = umkms.filter(
      (u) => !u.checklist.completedIds.includes(item.id)
    ).length;
    const requestedCount = umkms.filter((u) =>
      u.checklist.facilitationRequestedIds.includes(item.id)
    ).length;
    return {
      id: item.id,
      label: item.label.id,
      stage: item.stage,
      missingCount,
      requestedCount,
    };
  }).sort((a, b) => b.missingCount - a.missingCount);

  return (
    <AdminLayout breadcrumb="Statistik Kecamatan">
      <div className="space-y-5 sm:space-y-8">
        <div className="flex flex-col items-start justify-between gap-2.5 sm:flex-row sm:items-end sm:gap-3">
          <div>
            <h1 className="font-display text-[19px] font-bold leading-[1.2] tracking-[-0.4px] text-[#18241f] sm:text-[28px] sm:tracking-[-1.2px]">
              Dashboard Kurasi &amp; Statistik Kecamatan
            </h1>
            <p className="mt-1 text-[13px] text-[#38433d] sm:text-[15px]">
              Pemetaan kesiapan ekspor UMKM, publikasi katalog global, dan kekurangan dokumen per
              desa.
            </p>
          </div>
          <Link
            to="/admin/curation"
            className="inline-flex h-9 items-center gap-1.5 rounded-[14px] bg-[#235c45] px-3.5 text-[12.5px] font-bold text-white hover:bg-[#194734] sm:h-10 sm:rounded-[16px] sm:px-4 sm:text-[14px] whitespace-nowrap"
          >
            <span>Buka Antrean Kurasi</span>
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </Link>
        </div>

        {/* 4-Column Crisp Divider KPI Strip (2x2 mobile, 4x1 desktop) */}
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-[#d8dcd3] bg-[#d8dcd3] sm:rounded-[16px] lg:grid-cols-4">
          <div className="bg-white/95 p-3.5 sm:p-5">
            <p className="text-[11px] font-medium text-[#56615b] sm:text-[12px]">UMKM Terdaftar</p>
            <p className="mt-1 font-display text-[22px] font-bold leading-none text-[#235c45] tabular-nums sm:text-[32px]">
              {umkms.length}
            </p>
            <p className="mt-1.5 text-[10.5px] text-[#56615b] sm:text-[12px]">
              {VILLAGES.length} desa sentra
            </p>
          </div>
          <div className="bg-white/95 p-3.5 sm:p-5">
            <p className="text-[11px] font-medium text-[#56615b] sm:text-[12px]">Produk Tayang</p>
            <p className="mt-1 font-display text-[22px] font-bold leading-none text-[#18241f] tabular-nums sm:text-[32px]">
              {publishedCount}
              <span className="text-[14px] font-semibold text-[#7a847c] sm:text-[18px]">
                /{products.length}
              </span>
            </p>
            <p className="mt-1.5 text-[10.5px] text-[#56615b] sm:text-[12px]">
              Katalog B2B Global
            </p>
          </div>
          <div className="bg-white/95 p-3.5 sm:p-5">
            <p className="text-[11px] font-medium text-[#56615b] sm:text-[12px]">Tiket Aktif</p>
            <p className="mt-1 font-display text-[22px] font-bold leading-none text-[#18241f] tabular-nums sm:text-[32px]">
              {activeTickets}
            </p>
            <p className="mt-1.5 text-[10.5px] text-[#56615b] sm:text-[12px]">
              Menunggu kurasi
            </p>
          </div>
          <div className="bg-white/95 p-3.5 sm:p-5">
            <p className="text-[11px] font-medium text-[#56615b] sm:text-[12px]">Inquiry Buyer</p>
            <p className="mt-1 font-display text-[22px] font-bold leading-none text-[#235c45] tabular-nums sm:text-[32px]">
              {inquiries.length}
            </p>
            <p className="mt-1.5 text-[10.5px] text-[#56615b] sm:text-[12px]">
              Permintaan sampel / RFQ
            </p>
          </div>
        </div>

        {/* Rekap Kekurangan Dokumen per Desa: Mobile Cards + Desktop Table */}
        <section className="overflow-hidden rounded-[20px] border border-[#e4e7de] bg-white/95 sm:rounded-[32px]">
          <div className="border-b border-[#d8dcd3] px-4 py-3.5 sm:px-6 sm:py-5">
            <h2 className="font-display text-[17px] font-semibold leading-[1.25] text-[#18241f] sm:text-[22px]">
              Rekap Kesiapan &amp; Kekurangan Dokumen per Desa
            </h2>
            <p className="mt-1 text-[12.5px] text-[#56615b] sm:text-[14px]">
              Prioritas pendampingan legalitas dan kemasan berdasarkan desa asal UMKM.
            </p>
          </div>

          {/* Mobile Card List */}
          <div className="divide-y divide-[#d8dcd3] md:hidden">
            {villageGapSummary.map((row) => (
              <div key={row.village} className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-[15px] font-bold text-[#18241f]">
                    Desa {row.village}
                  </p>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[12px] font-bold tabular-nums ${
                      row.avgScore >= 85
                        ? 'bg-[#dcf0e4] text-[#16422e]'
                        : row.avgScore >= 60
                          ? 'bg-[#f3f4ef] text-[#18241f]'
                          : 'bg-[#fdf1ed] text-[#b44c2e]'
                    }`}
                  >
                    Skor {row.avgScore}%
                  </span>
                </div>
                <p className="mt-1 text-[12px] font-medium text-[#56615b] tabular-nums">
                  {row.umkmCount} UMKM · {row.publishedCount}/{row.totalProducts} Produk Tayang
                </p>
                <p className="mt-2 text-[12px] leading-[1.4] text-[#38433d]">
                  {row.missingItems.length > 0 ? (
                    <>
                      <strong className="text-[#18241f]">Kekurangan:</strong>{' '}
                      {row.missingItems.join(' · ')}
                    </>
                  ) : (
                    <span className="font-semibold text-[#16422e]">
                      Seluruh dokumen tahap 1 &amp; 2 terpenuhi
                    </span>
                  )}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-[#d8dcd3] bg-[#f3f4ef] text-[12px] font-bold text-[#56615b]">
                  <th className="px-6 py-3">Desa Sentra</th>
                  <th className="px-4 py-3 text-right">UMKM</th>
                  <th className="px-4 py-3 text-right">Produk Tayang</th>
                  <th className="px-4 py-3 text-right">Rata-rata Skor</th>
                  <th className="px-6 py-3">Kekurangan Dokumen / Standar Utama</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d8dcd3]">
                {villageGapSummary.map((row) => (
                  <tr key={row.village} className="hover:bg-[#fbfbf9]">
                    <td className="px-6 py-3.5 font-semibold text-[#18241f] whitespace-nowrap">
                      Desa {row.village}
                    </td>
                    <td className="px-4 py-3.5 text-right font-medium text-[#38433d] tabular-nums">
                      {row.umkmCount}
                    </td>
                    <td className="px-4 py-3.5 text-right font-medium text-[#38433d] tabular-nums">
                      {row.publishedCount}/{row.totalProducts}
                    </td>
                    <td className="px-4 py-3.5 text-right font-bold tabular-nums">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[12px] ${
                          row.avgScore >= 85
                            ? 'bg-[#dcf0e4] text-[#16422e]'
                            : row.avgScore >= 60
                              ? 'bg-[#f3f4ef] text-[#18241f]'
                              : 'bg-[#fdf1ed] text-[#b44c2e]'
                        }`}
                      >
                        {row.avgScore}%
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-[13px] text-[#38433d]">
                      {row.missingItems.length > 0 ? (
                        row.missingItems.join(' · ')
                      ) : (
                        <span className="font-semibold text-[#16422e]">
                          Seluruh dokumen tahap 1 &amp; 2 terpenuhi
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Peta Kekurangan Kriteria Ekspor */}
        <section className="overflow-hidden rounded-[20px] border border-[#e4e7de] bg-white/95 sm:rounded-[32px]">
          <div className="border-b border-[#d8dcd3] px-4 py-3.5 sm:px-6 sm:py-5">
            <h2 className="font-display text-[17px] font-semibold leading-[1.25] text-[#18241f] sm:text-[22px]">
              Peta Kekurangan Kriteria Ekspor
            </h2>
            <p className="mt-1 text-[12.5px] text-[#56615b] sm:text-[14px]">
              Rekap jumlah UMKM yang belum memenuhi kriteria beserta permintaan fasilitasi.
            </p>
          </div>

          {/* Mobile Card List */}
          <div className="divide-y divide-[#d8dcd3] md:hidden">
            {districtMissingDocs.map((row) => (
              <div key={row.id} className="p-4">
                <p className="text-[14px] font-semibold text-[#18241f]">{row.label}</p>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-[12px] tabular-nums">
                  <span className="text-[#56615b]">Tahap {row.stage}</span>
                  <span className="font-semibold text-[#18241f]">{row.missingCount} belum punya</span>
                  <span className="font-bold text-[#235c45]">
                    {row.requestedCount} minta fasilitasi
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-[#d8dcd3] bg-[#f3f4ef] text-[12px] font-bold text-[#56615b]">
                  <th className="px-6 py-3">Kriteria Kesiapan</th>
                  <th className="px-4 py-3">Tahap</th>
                  <th className="px-4 py-3 text-right">Belum Memiliki</th>
                  <th className="px-6 py-3 text-right">Minta Fasilitasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d8dcd3]">
                {districtMissingDocs.map((row) => (
                  <tr key={row.id} className="hover:bg-[#fbfbf9]">
                    <td className="px-6 py-3 font-semibold text-[#18241f]">{row.label}</td>
                    <td className="px-4 py-3 text-[13px] text-[#56615b] whitespace-nowrap">
                      Tahap {row.stage}
                    </td>
                    <td className="px-4 py-3 text-right font-medium text-[#38433d] tabular-nums">
                      {row.missingCount} UMKM
                    </td>
                    <td className="px-6 py-3 text-right font-bold text-[#235c45] tabular-nums">
                      {row.requestedCount} UMKM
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
