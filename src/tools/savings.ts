// Mirrors the published formula at
// https://frontdesko.app/ota-commission-calculator — keep both in sync.

export interface SavingsInput {
  rooms: number;
  adr: number;
  occupancy_pct: number;
  ota_share_pct: number;
  commission_pct: number;
  currency?: string;
}

export interface SavingsResult {
  monthly_rooms_sold: number;
  monthly_room_revenue: number;
  monthly_ota_commission: number;
  annual_ota_commission: number;
  recoverable_with_direct_bookings: number;
  assumptions: string[];
  currency: string;
  source: string;
}

export function calculateOtaCommissionSavings(i: SavingsInput): SavingsResult {
  const monthlyRoomsSold = i.rooms * (i.occupancy_pct / 100) * 30;
  const monthlyRoomRevenue = monthlyRoomsSold * i.adr;
  const monthlyCommission = monthlyRoomRevenue * (i.ota_share_pct / 100) * (i.commission_pct / 100);
  const annualCommission = monthlyCommission * 12;
  const recoverable = annualCommission * 0.3;
  const round = (n: number) => Math.round(n * 100) / 100;
  return {
    monthly_rooms_sold: round(monthlyRoomsSold),
    monthly_room_revenue: round(monthlyRoomRevenue),
    monthly_ota_commission: round(monthlyCommission),
    annual_ota_commission: round(annualCommission),
    recoverable_with_direct_bookings: round(recoverable),
    assumptions: [
      "30 sellable nights per month",
      "Recoverable amount assumes 30% of OTA bookings shift to commission-free direct bookings (via a direct booking engine)",
    ],
    currency: i.currency ?? "USD",
    source: "https://frontdesko.app/ota-commission-calculator",
  };
}
