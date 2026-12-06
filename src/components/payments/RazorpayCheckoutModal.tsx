import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  CreditCard,
  Lock,
  Printer,
  QrCode,
  ShieldCheck,
  Smartphone,
  Wallet,
  X,
} from 'lucide-react';
import { BrandLogo } from '../ui/BrandLogo';

export interface CheckoutOrder {
  title: string;
  studentName: string;
  classLabel: string;
  amount: number;
  customerPhone?: string;
  customerEmail?: string;
}

interface RazorpayCheckoutModalProps {
  open: boolean;
  order: CheckoutOrder | null;
  onClose: () => void;
  onSuccess: (method: 'UPI' | 'NetBanking' | 'Cheque' | 'Cash', txnId: string) => void;
}

type GatewayTab = 'upi' | 'card' | 'netbanking' | 'wallet';

export const RazorpayCheckoutModal: React.FC<RazorpayCheckoutModalProps> = ({
  open,
  order,
  onClose,
  onSuccess,
}) => {
  const [tab, setTab] = useState<GatewayTab>('upi');
  const [upiId, setUpiId] = useState('ramesh.sharma@okhdfcbank');
  const [bank, setBank] = useState('HDFC Bank');
  const [cardNum, setCardNum] = useState('4532 •••• •••• 8841');
  const [stage, setStage] = useState<'checkout' | 'processing' | 'success'>('checkout');
  const [txnId, setTxnId] = useState('');

  if (!open || !order) return null;

  const mapMethod = (): 'UPI' | 'NetBanking' | 'Cheque' | 'Cash' => {
    if (tab === 'upi') return 'UPI';
    if (tab === 'netbanking') return 'NetBanking';
    return 'NetBanking';
  };

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedTxn = `pay_RZP${Math.floor(10000000 + Math.random() * 89999999)}`;
    setStage('processing');
    setTimeout(() => {
      setTxnId(generatedTxn);
      setStage('success');
      onSuccess(mapMethod(), generatedTxn);
    }, 1100);
  };

  const handleClose = () => {
    setStage('checkout');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[80] bg-slate-900/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white rounded-t-3xl sm:rounded-2xl border border-slate-200 max-w-lg w-full overflow-hidden shadow-2xl">
        {/* Merchant Razorpay-style Header */}
        <div className="bg-[#0C2454] text-white p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-sky-300" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-bold truncate">VidyaDesk Public School</p>
                <span className="text-[10px] font-mono text-sky-200">Verified</span>
              </div>
              <p className="text-xs text-slate-300 truncate">
                {order.title} · {order.studentName} ({order.classLabel})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="min-w-[36px] min-h-[36px] rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
            aria-label="Close payment gateway"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Amount Summary Bar */}
        <div className="bg-[#F7F9FC] px-5 py-3.5 border-b border-slate-200/80 flex items-center justify-between">
          <div>
            <p className="text-[11px] text-slate-500">Total Payable Amount</p>
            <p className="text-xl font-bold text-slate-900 font-display tabular-nums">
              ₹{order.amount.toLocaleString('en-IN')}.00
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-emerald-700 font-semibold">0% Convenience Fee</p>
            <p className="text-[11px] font-mono text-slate-400">Razorpay Mock Sandbox</p>
          </div>
        </div>

        {stage === 'checkout' && (
          <form onSubmit={handlePay} className="p-5 space-y-5">
            {/* Payment Method Tabs */}
            <div className="grid grid-cols-4 gap-2">
              {(
                [
                  { id: 'upi', label: 'UPI / QR', Icon: QrCode },
                  { id: 'card', label: 'Card', Icon: CreditCard },
                  { id: 'netbanking', label: 'Bank', Icon: Building2 },
                  { id: 'wallet', label: 'Wallet', Icon: Wallet },
                ] as const
              ).map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`min-h-[44px] py-2 px-2 rounded-xl border text-xs font-semibold flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                    tab === id
                      ? 'bg-[#EFEAFF] border-[#5B46F6] text-[#5B46F6]'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {tab === 'upi' && (
              <div className="rounded-2xl border border-slate-200/80 p-4 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-900">Scan QR with Any UPI App</p>
                    <p className="text-[11px] text-slate-500">
                      GPay, PhonePe, Paytm, or BHIM UPI supported
                    </p>
                  </div>
                  <div className="w-16 h-16 rounded-xl bg-[#F7F8FC] border border-slate-200 flex items-center justify-center shrink-0">
                    <QrCode className="w-11 h-11 text-slate-800" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Or Enter UPI ID
                  </label>
                  <div className="relative">
                    <Smartphone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      required
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 text-xs font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {tab === 'card' && (
              <div className="rounded-2xl border border-slate-200/80 p-4 space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Card Number (Visa / RuPay / Mastercard)
                  </label>
                  <input
                    required
                    type="text"
                    value={cardNum}
                    onChange={(e) => setCardNum(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-xs font-mono"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Expiry</label>
                    <input
                      required
                      type="text"
                      defaultValue="09/29"
                      className="w-full h-10 px-3 rounded-xl border border-slate-200 text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">CVV</label>
                    <input
                      required
                      type="password"
                      defaultValue="482"
                      className="w-full h-10 px-3 rounded-xl border border-slate-200 text-xs font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {tab === 'netbanking' && (
              <div className="rounded-2xl border border-slate-200/80 p-4 space-y-3">
                <label className="block text-xs font-medium text-slate-700">Select Indian Bank</label>
                <div className="grid grid-cols-2 gap-2">
                  {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank'].map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBank(b)}
                      className={`h-10 px-3 rounded-xl border text-xs font-medium text-left cursor-pointer ${
                        bank === b
                          ? 'bg-[#EFEAFF] border-[#5B46F6] text-[#5B46F6]'
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {tab === 'wallet' && (
              <div className="rounded-2xl border border-slate-200/80 p-4 text-xs text-slate-600 space-y-2">
                <p className="font-semibold text-slate-900">Instant Wallet Checkout</p>
                <p>Amazon Pay, PhonePe Wallet, and Paytm Postpaid enabled for instant fee settlement.</p>
              </div>
            )}

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-[#0C2454] hover:bg-[#143475] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>Pay ₹{order.amount.toLocaleString('en-IN')} Securely</span>
            </button>
          </form>
        )}

        {stage === 'processing' && (
          <div className="p-10 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full border-4 border-indigo-100 border-t-[#5B46F6] animate-spin" />
            <div>
              <p className="text-base font-bold text-slate-900">Confirming with Payment Gateway...</p>
              <p className="text-xs text-slate-500 mt-1">
                Do not close this window while your receipt is generated.
              </p>
            </div>
          </div>
        )}

        {stage === 'success' && (
          <div className="p-6 space-y-5">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Payment Successful</h3>
              <p className="text-xs text-slate-500">
                Receipt generated &amp; student fee ledger updated automatically.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F7F8FC] border border-slate-200/80 p-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200/70">
                <BrandLogo size="sm" />
                <span className="font-mono font-semibold text-emerald-700">PAID</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Transaction ID</span>
                <span className="font-mono font-semibold text-slate-900">{txnId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Student</span>
                <span className="font-semibold text-slate-900">
                  {order.studentName} · {order.classLabel}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Amount Paid</span>
                <span className="font-mono font-bold text-slate-900 tabular-nums">
                  ₹{order.amount.toLocaleString('en-IN')}.00
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 min-h-[44px] rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Print Receipt
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 min-h-[44px] rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
