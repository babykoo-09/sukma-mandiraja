import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { AdminLayout } from '../../components/AdminLayout';
import { usePortalData } from '../../context/PortalDataContext';
import { INQUIRY_STATUS_OPTIONS } from '../../data/translations';
import type { InquiryStatus } from '../../types';

function inquiryBadgeStyle(status: InquiryStatus): string {
  switch (status) {
    case 'Selesai':
    case 'Sampel Dikirim':
      return 'bg-[#dcf0e4] text-[#16422e]';
    case 'Diproses Kurator':
      return 'bg-[#172922] text-white';
    default:
      return 'bg-[#235c45] text-white';
  }
}

export function AdminInquiriesPage() {
  const { inquiries, updateInquiryStatus } = usePortalData();
  const [statusFilter, setStatusFilter] = useState<'all' | InquiryStatus>('all');

  const filteredInquiries = inquiries.filter(
    (inq) => statusFilter === 'all' || inq.status === statusFilter
  );

  return (
    <AdminLayout breadcrumb="Permintaan Buyer">
      <div className="space-y-5 sm:space-y-6">
        <div>
          <h1 className="font-display text-[19px] font-bold leading-[1.2] tracking-[-0.4px] text-[#18241f] sm:text-[28px] sm:tracking-[-1.2px]">
            Daftar Permintaan Buyer (RFQ)
          </h1>
          <p className="mt-1 text-[13px] text-[#38433d] sm:text-[15px]">
            Seluruh permintaan sampel dan penawaran harga yang masuk dari halaman detail produk
            Katalog B2B.
          </p>
        </div>

        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-[14px] border border-[#e4e7de] bg-white/95 p-3 sm:flex-wrap sm:gap-2 sm:overflow-visible sm:rounded-[16px] sm:p-4">
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            className={`rounded-full px-3 py-1.5 text-[11.5px] font-bold transition-colors whitespace-nowrap shrink-0 sm:px-3.5 sm:text-[13px] ${
              statusFilter === 'all'
                ? 'bg-[#235c45] text-white'
                : 'bg-[#f3f4ef] text-[#18241f] hover:bg-[#e4e7de]'
            }`}
          >
            Semua ({inquiries.length})
          </button>
          {INQUIRY_STATUS_OPTIONS.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-full px-3 py-1.5 text-[11.5px] font-bold transition-colors whitespace-nowrap shrink-0 sm:px-3.5 sm:text-[13px] ${
                statusFilter === status
                  ? 'bg-[#235c45] text-white'
                  : 'bg-[#f3f4ef] text-[#18241f] hover:bg-[#e4e7de]'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <section className="overflow-hidden rounded-[20px] border border-[#e4e7de] bg-white/95 sm:rounded-[32px]">
          {filteredInquiries.length === 0 ? (
            <div className="p-8 text-center text-[13px] text-[#56615b] sm:p-10 sm:text-[14px]">
              Belum ada permintaan buyer pada status ini.
            </div>
          ) : (
            <>
              {/* Mobile Card List */}
              <div className="divide-y divide-[#d8dcd3] md:hidden">
                {filteredInquiries.map((inq) => (
                  <div key={inq.id} className="space-y-2.5 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[12px] font-bold text-[#56615b] tabular-nums">
                          {inq.inquiryCode} · {inq.createdAt}
                        </p>
                        <p className="mt-0.5 font-display text-[15px] font-bold text-[#18241f]">
                          {inq.companyName}
                        </p>
                      </div>
                      <select
                        value={inq.status}
                        aria-label={`Ubah status ${inq.inquiryCode}`}
                        onChange={(e) =>
                          updateInquiryStatus(inq.id, e.target.value as InquiryStatus)
                        }
                        className={`h-8 rounded-full px-3 text-[11px] font-bold focus:outline-none focus:ring-2 focus:ring-[#235c45] ${inquiryBadgeStyle(
                          inq.status
                        )}`}
                      >
                        {INQUIRY_STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-white text-[#18241f]">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="text-[13px] text-[#38433d]">
                      <p>
                        <strong className="text-[#18241f]">Tujuan:</strong> {inq.destinationCountryCity}
                      </p>
                      <p>
                        <strong className="text-[#18241f]">Kontak:</strong> {inq.contactEmailOrWa}
                      </p>
                      <p className="tabular-nums">
                        <strong className="text-[#18241f]">Volume:</strong> {inq.estimatedVolume}
                      </p>
                    </div>

                    <Link
                      to={`/catalog/${inq.productSlug}`}
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#235c45] underline"
                    >
                      <span>{inq.productName.id}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </Link>

                    {inq.message && (
                      <p className="rounded-[12px] bg-[#f3f4ef] px-3 py-2 text-[12px] text-[#56615b]">
                        {inq.message}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Desktop Table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="border-b border-[#d8dcd3] bg-[#f3f4ef] text-[12px] font-bold text-[#56615b]">
                      <th className="px-6 py-3">Kode &amp; Tanggal</th>
                      <th className="px-4 py-3">Perusahaan &amp; Tujuan</th>
                      <th className="px-4 py-3">Produk &amp; Sentra</th>
                      <th className="px-4 py-3">Estimasi Volume</th>
                      <th className="px-6 py-3 text-right">Status Tindak Lanjut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#d8dcd3]">
                    {filteredInquiries.map((inq) => (
                      <tr key={inq.id} className="align-top hover:bg-[#fbfbf9]">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <p className="text-[13px] font-bold text-[#18241f] tabular-nums">
                            {inq.inquiryCode}
                          </p>
                          <p className="mt-1 text-[12px] text-[#56615b] tabular-nums">
                            {inq.createdAt}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <p className="font-bold text-[#18241f]">{inq.companyName}</p>
                          <p className="mt-0.5 text-[13px] text-[#38433d]">
                            {inq.destinationCountryCity}
                          </p>
                          <p className="mt-1 text-[12px] font-semibold text-[#235c45]">
                            {inq.contactEmailOrWa}
                          </p>
                          {inq.message && (
                            <p className="mt-1.5 max-w-xs text-[12px] text-[#56615b]">
                              {inq.message}
                            </p>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          <Link
                            to={`/catalog/${inq.productSlug}`}
                            className="inline-flex items-center gap-1 font-semibold text-[#18241f] hover:text-[#235c45] hover:underline"
                          >
                            <span>{inq.productName.id}</span>
                            <ExternalLink className="h-3 w-3 shrink-0" />
                          </Link>
                          <p className="mt-0.5 text-[12px] text-[#56615b]">Desa {inq.village}</p>
                        </td>
                        <td className="px-4 py-4 text-[13px] font-semibold text-[#18241f] tabular-nums">
                          {inq.estimatedVolume}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <select
                            value={inq.status}
                            aria-label={`Ubah status ${inq.inquiryCode}`}
                            onChange={(e) =>
                              updateInquiryStatus(inq.id, e.target.value as InquiryStatus)
                            }
                            className={`h-9 rounded-full px-3.5 text-[12px] font-bold focus:outline-none focus:ring-2 focus:ring-[#235c45] ${inquiryBadgeStyle(
                              inq.status
                            )}`}
                          >
                            {INQUIRY_STATUS_OPTIONS.map((opt) => (
                              <option key={opt} value={opt} className="bg-white text-[#18241f]">
                                {opt}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      </div>
    </AdminLayout>
  );
}
