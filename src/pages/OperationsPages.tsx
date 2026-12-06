import React, { useMemo, useState } from 'react';
import {
  BedDouble,
  BookOpen,
  Bus,
  CheckCircle2,
  CreditCard,
  MapPin,
  Pencil,
  Phone,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { Avatar } from '../components/ui/Avatar';
import { FeeCollectionBars } from '../components/ui/Infographics';
import { RazorpayCheckoutModal } from '../components/payments/RazorpayCheckoutModal';
import {
  FeeRecord,
  HostelRoom,
  LibraryBook,
  NoticeItem,
  TransportRoute,
} from '../types/school';

export const LibraryPage: React.FC = () => {
  const { books, addBook, updateBook, deleteBook, toggleBookIssue, can } = useSchool();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<LibraryBook | null>(null);
  const [form, setForm] = useState({
    isbn: '978-93-5201-442-0',
    title: '',
    author: '',
    category: 'Mathematics' as LibraryBook['category'],
    totalCopies: 15,
    availableCopies: 15,
    digitalFilesCount: 120,
    shelfCode: 'A-12',
  });

  const canManage = can('library', 'edit') || can('library', 'create');
  const categories = ['All', 'Mathematics', 'Science', 'Literature', 'English', 'Computer Science', 'Social Studies'];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return books.filter((b) => {
      const matchesQ =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.isbn.toLowerCase().includes(q);
      const matchesCat = category === 'All' || b.category === category;
      return matchesQ && matchesCat;
    });
  }, [books, search, category]);

  const openAdd = () => {
    setEditing(null);
    setForm({
      isbn: `978-93-${Math.floor(1000 + Math.random() * 8999)}-0`,
      title: '',
      author: '',
      category: 'Mathematics',
      totalCopies: 12,
      availableCopies: 12,
      digitalFilesCount: 140,
      shelfCode: 'B-08',
    });
    setShowModal(true);
  };

  const openEdit = (book: LibraryBook) => {
    setEditing(book);
    setForm({
      isbn: book.isbn,
      title: book.title,
      author: book.author,
      category: book.category,
      totalCopies: book.totalCopies,
      availableCopies: book.availableCopies,
      digitalFilesCount: book.digitalFilesCount,
      shelfCode: book.shelfCode,
    });
    setShowModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const payload = {
      ...form,
      title: form.title.trim(),
      author: form.author.trim() || 'NCERT Editorial',
      totalCopies: Number(form.totalCopies),
      availableCopies: Number(form.availableCopies),
      digitalFilesCount: Number(form.digitalFilesCount),
    };
    if (editing) {
      updateBook(editing.id, payload);
    } else {
      addBook(payload);
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Central Library &amp; e-Resources</h1>
          <p className="text-sm text-slate-500 mt-1">
            Physical volumes, digital study PDFs, and active student circulation
          </p>
        </div>

        {can('library', 'create') && (
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#5B46F6] text-white text-sm font-medium hover:bg-[#4B36E0] cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            Add Book
          </button>
        )}
      </div>

      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title, author, or ISBN..."
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-[#F7F8FC] border border-slate-200 text-sm focus:outline-none focus:border-[#5B46F6]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#EFEAFF] text-[#5B46F6]'
                    : 'bg-[#F7F8FC] text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((book) => (
            <div
              key={book.id}
              className="rounded-2xl border border-slate-200/80 p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-indigo-50 text-[#5B46F6] flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{book.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {book.author} · {book.category}
                    </p>
                    <p className="text-[11px] font-mono text-slate-400 mt-1">
                      ISBN {book.isbn} · Shelf {book.shelfCode}
                    </p>
                  </div>
                </div>
                {canManage && (
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEdit(book)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-[#5B46F6] hover:bg-slate-50 cursor-pointer"
                      title="Edit book"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteBook(book.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                      title="Delete book"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                <div className="space-y-0.5">
                  <p className="text-slate-600 tabular-nums">
                    Available:{' '}
                    <span className="font-semibold text-slate-900">
                      {book.availableCopies}/{book.totalCopies}
                    </span>{' '}
                    · {book.digitalFilesCount.toLocaleString('en-IN')} PDFs
                  </p>
                  {book.issuedTo && (
                    <p className="text-amber-700">
                      Issued to {book.issuedTo} (Due {book.dueDate})
                    </p>
                  )}
                </div>

                {canManage && (
                  <button
                    type="button"
                    onClick={() => toggleBookIssue(book.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap ${
                      book.issuedTo
                        ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        : 'bg-[#5B46F6] text-white hover:bg-[#4B36E0]'
                    }`}
                  >
                    {book.issuedTo ? 'Return Book' : 'Issue Copy'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                {editing ? 'Edit Library Book' : 'Add Book to Catalog'}
              </h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Book Title</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Concepts of Physics Vol 1"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Author</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. H.C. Verma"
                    value={form.author}
                    onChange={(e) => setForm({ ...form, author: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value as LibraryBook['category'] })
                    }
                    className="w-full h-10 px-2.5 rounded-xl border border-slate-200 text-sm"
                  >
                    {categories.filter((c) => c !== 'All').map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Shelf</label>
                  <input
                    required
                    type="text"
                    value={form.shelfCode}
                    onChange={(e) => setForm({ ...form, shelfCode: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Total</label>
                  <input
                    type="number"
                    min={1}
                    value={form.totalCopies}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        totalCopies: Number(e.target.value),
                        availableCopies: Number(e.target.value),
                      })
                    }
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">PDFs</label>
                  <input
                    type="number"
                    min={0}
                    value={form.digitalFilesCount}
                    onChange={(e) =>
                      setForm({ ...form, digitalFilesCount: Number(e.target.value) })
                    }
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
                >
                  {editing ? 'Save Book' : 'Add Book'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export const AccountPage: React.FC = () => {
  const {
    fees,
    students,
    teachers,
    addFeeInvoice,
    updateFee,
    deleteFee,
    markFeePaid,
    can,
    activeRole,
    currentUser,
  } = useSchool();
  const [tab, setTab] = useState<'fees' | 'payroll'>('fees');
  const [selectedFee, setSelectedFee] = useState<FeeRecord | null>(null);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [editingFee, setEditingFee] = useState<FeeRecord | null>(null);
  const [invoiceForm, setInvoiceForm] = useState({
    studentId: students[0]?.id || 'VD26101',
    term: 'Term 3 Tuition',
    amount: 24500,
    dueDate: '25 Jan 2027',
  });

  const isFinanceRole = activeRole === 'admin' || activeRole === 'accountant';
  const isPersonalScope = activeRole === 'student' || activeRole === 'parent';
  const canPay = can('account', 'create') || can('account', 'edit');

  const visibleFees = useMemo(() => {
    if (isPersonalScope) {
      return fees.filter((f) => f.studentId === currentUser.linkedStudentId);
    }
    return fees;
  }, [isPersonalScope, fees, currentUser.linkedStudentId]);

  const totals = useMemo(() => {
    const collected = visibleFees.reduce((s, f) => s + f.paidAmount, 0);
    const total = visibleFees.reduce((s, f) => s + f.amount, 0);
    return { collected, pending: total - collected };
  }, [visibleFees]);

  const openAddInvoice = () => {
    setEditingFee(null);
    setInvoiceForm({
      studentId: students[0]?.id || 'VD26101',
      term: 'Term 3 Tuition',
      amount: 24500,
      dueDate: '25 Jan 2027',
    });
    setShowInvoiceModal(true);
  };

  const openEditInvoice = (f: FeeRecord) => {
    setEditingFee(f);
    setInvoiceForm({
      studentId: f.studentId,
      term: f.term,
      amount: f.amount,
      dueDate: f.dueDate,
    });
    setShowInvoiceModal(true);
  };

  const handleSaveInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const stu = students.find((s) => s.id === invoiceForm.studentId) || students[0];
    if (editingFee) {
      updateFee(editingFee.id, {
        term: invoiceForm.term,
        amount: Number(invoiceForm.amount),
        dueDate: invoiceForm.dueDate,
      });
    } else if (stu) {
      addFeeInvoice({
        studentId: stu.id,
        studentName: stu.name,
        className: `${stu.className}-${stu.section}`,
        term: invoiceForm.term,
        amount: Number(invoiceForm.amount),
        paidAmount: 0,
        dueDate: invoiceForm.dueDate,
        status: 'Pending',
      });
    }
    setShowInvoiceModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {isPersonalScope ? 'My Fee Receipts & Dues' : 'Accounts & Fee Ledger'}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {isPersonalScope
              ? 'Term tuition status, digital receipts, and instant Razorpay checkout'
              : 'Term tuition collection, digital receipts, and staff payroll register'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isFinanceRole && (
            <div className="flex items-center gap-1 p-1 rounded-xl bg-white border border-slate-200">
              <button
                type="button"
                onClick={() => setTab('fees')}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                  tab === 'fees' ? 'bg-[#EFEAFF] text-[#5B46F6]' : 'text-slate-600'
                }`}
              >
                Student Fee Ledger
              </button>
              <button
                type="button"
                onClick={() => setTab('payroll')}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                  tab === 'payroll' ? 'bg-[#EFEAFF] text-[#5B46F6]' : 'text-slate-600'
                }`}
              >
                Staff Payroll
              </button>
            </div>
          )}

          {isFinanceRole && tab === 'fees' && can('account', 'create') && (
            <button
              type="button"
              onClick={openAddInvoice}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              New Fee Invoice
            </button>
          )}
        </div>
      </div>

      {tab === 'fees' || !isFinanceRole ? (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          <div className="xl:col-span-8 bg-white border border-slate-200/80 rounded-2xl p-6 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-medium text-slate-400">
                  <th className="pb-3 pr-4">Receipt / Invoice</th>
                  <th className="pb-3 pr-4">Student</th>
                  <th className="pb-3 pr-4">Term</th>
                  <th className="pb-3 pr-4 text-right">Amount</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {visibleFees.map((f) => (
                  <tr key={f.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 pr-4 font-mono text-xs text-slate-600">
                      {f.receiptNo}
                    </td>
                    <td className="py-3.5 pr-4">
                      <p className="font-semibold text-slate-900">{f.studentName}</p>
                      <p className="text-xs text-slate-400">{f.className}</p>
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-slate-600">{f.term}</td>
                    <td className="py-3.5 pr-4 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                      ₹{f.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 pr-4">
                      <span
                        className={`text-xs font-semibold ${
                          f.status === 'Paid'
                            ? 'text-emerald-700'
                            : f.status === 'Pending'
                            ? 'text-amber-700'
                            : 'text-rose-600'
                        }`}
                      >
                        {f.status}
                      </span>
                    </td>
                    <td className="py-3.5 text-right">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        {f.status === 'Paid' ? (
                          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            {f.method}
                          </span>
                        ) : canPay ? (
                          <button
                            type="button"
                            onClick={() => setSelectedFee(f)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer whitespace-nowrap"
                          >
                            <CreditCard className="w-3.5 h-3.5" />
                            {isPersonalScope ? 'Pay Now' : 'Collect'}
                          </button>
                        ) : (
                          <span className="text-xs text-slate-400">Due {f.dueDate}</span>
                        )}

                        {isFinanceRole && can('account', 'edit') && (
                          <>
                            <button
                              type="button"
                              onClick={() => openEditInvoice(f)}
                              className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-[#5B46F6] cursor-pointer"
                              title="Edit invoice"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteFee(f.id)}
                              className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-rose-600 cursor-pointer"
                              title="Delete invoice"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="xl:col-span-4 bg-white border border-slate-200/80 rounded-2xl p-6 space-y-5">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {isPersonalScope ? 'My Term Summary' : 'Collection Analytics'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {isPersonalScope ? 'Annual academic fee breakdown' : 'Monthly fee realization rate'}
              </p>
            </div>
            {!isPersonalScope && <FeeCollectionBars />}
            <div className="border-t border-slate-100 pt-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">{isPersonalScope ? 'Total Paid' : 'Collected This Term'}</span>
                <span className="font-mono font-bold text-emerald-700 tabular-nums">
                  ₹{totals.collected.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{isPersonalScope ? 'Balance Due' : 'Pending Receivables'}</span>
                <span className="font-mono font-bold text-amber-700 tabular-nums">
                  ₹{totals.pending.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-medium text-slate-400">
                <th className="pb-3 pr-4">Faculty Member</th>
                <th className="pb-3 pr-4">Emp ID</th>
                <th className="pb-3 pr-4">Department</th>
                <th className="pb-3 pr-4 text-right">Monthly Salary</th>
                <th className="pb-3 text-right">Disbursement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {teachers.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-3">
                      <Avatar src={t.avatar} name={t.name} size="sm" />
                      <span className="font-medium text-slate-900">{t.name}</span>
                    </div>
                  </td>
                  <td className="py-3.5 pr-4 font-mono text-xs text-slate-500">{t.empId}</td>
                  <td className="py-3.5 pr-4 text-xs text-slate-600">{t.department}</td>
                  <td className="py-3.5 pr-4 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                    ₹{t.salaryMonthly.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3.5 text-right text-xs font-semibold text-emerald-700">
                    Processed (01 Dec)
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showInvoiceModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                {editingFee ? 'Edit Fee Invoice' : 'Generate Fee Invoice'}
              </h2>
              <button
                type="button"
                onClick={() => setShowInvoiceModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveInvoice} className="space-y-3">
              {!editingFee && (
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Student</label>
                  <select
                    value={invoiceForm.studentId}
                    onChange={(e) => setInvoiceForm({ ...invoiceForm, studentId: e.target.value })}
                    className="w-full h-10 px-2.5 rounded-xl border border-slate-200 text-sm"
                  >
                    {students.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.className}-{s.section})
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Fee Term / Head</label>
                <input
                  required
                  type="text"
                  value={invoiceForm.term}
                  onChange={(e) => setInvoiceForm({ ...invoiceForm, term: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Amount (₹)</label>
                  <input
                    required
                    type="number"
                    value={invoiceForm.amount}
                    onChange={(e) =>
                      setInvoiceForm({ ...invoiceForm, amount: Number(e.target.value) })
                    }
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Due Date</label>
                  <input
                    required
                    type="text"
                    value={invoiceForm.dueDate}
                    onChange={(e) => setInvoiceForm({ ...invoiceForm, dueDate: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowInvoiceModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
                >
                  {editingFee ? 'Save Changes' : 'Create Invoice'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <RazorpayCheckoutModal
        open={!!selectedFee}
        order={
          selectedFee
            ? {
                title: selectedFee.term,
                studentName: selectedFee.studentName,
                classLabel: selectedFee.className,
                amount: selectedFee.amount - selectedFee.paidAmount,
              }
            : null
        }
        onClose={() => setSelectedFee(null)}
        onSuccess={(method, txnId) => {
          if (selectedFee) {
            markFeePaid(selectedFee.id, method, txnId);
          }
        }}
      />
    </div>
  );
};

export const NoticePage: React.FC = () => {
  const { notices, addNotice, updateNotice, deleteNotice, can, currentUser } = useSchool();
  const [catFilter, setCatFilter] = useState('All');
  const [showCreate, setShowCreate] = useState(false);
  const [editingNotice, setEditingNotice] = useState<NoticeItem | null>(null);
  const [form, setForm] = useState({
    title: '',
    category: 'Circular' as NoticeItem['category'],
    audience: 'All Students & Parents',
    summary: '',
  });

  const cats = ['All', 'Urgent', 'Academic', 'Event', 'Holiday', 'Circular'];
  const filtered = notices.filter((n) => catFilter === 'All' || n.category === catFilter);

  const openCreate = () => {
    setEditingNotice(null);
    setForm({ title: '', category: 'Circular', audience: 'All Students & Parents', summary: '' });
    setShowCreate(true);
  };

  const openEdit = (n: NoticeItem) => {
    setEditingNotice(n);
    setForm({
      title: n.title,
      category: n.category,
      audience: n.audience,
      summary: n.summary,
    });
    setShowCreate(true);
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (editingNotice) {
      updateNotice(editingNotice.id, {
        title: form.title.trim(),
        category: form.category,
        audience: form.audience,
        summary: form.summary.trim(),
      });
    } else {
      addNotice({
        title: form.title.trim(),
        category: form.category,
        date: '06 Dec 2026',
        time: '05:15 PM',
        audience: form.audience,
        author: currentUser.name,
        summary: form.summary.trim() || 'Official notice issued from VidyaDesk administration.',
      });
    }
    setShowCreate(false);
    setEditingNotice(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Campus Notice Board</h1>
          <p className="text-sm text-slate-500 mt-1">
            Official school circulars, exam alerts, and event announcements
          </p>
        </div>

        {can('notice', 'create') && (
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#5B46F6] text-white text-sm font-medium hover:bg-[#4B36E0] cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            Publish Notice
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCatFilter(c)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium cursor-pointer ${
              catFilter === c
                ? 'bg-[#EFEAFF] text-[#5B46F6]'
                : 'bg-white border border-slate-200 text-slate-600'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((n) => (
          <div
            key={n.id}
            className="bg-white border border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span
                  className={`font-semibold ${
                    n.category === 'Urgent'
                      ? 'text-rose-600'
                      : n.category === 'Event'
                      ? 'text-[#5B46F6]'
                      : 'text-emerald-700'
                  }`}
                >
                  {n.category} · {n.audience}
                </span>
                <span className="font-mono text-slate-400">
                  {n.date} · {n.time}
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900">{n.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{n.summary}</p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <Avatar src={n.authorAvatar} name={n.author} size="xs" />
                <span>
                  {n.author}
                  {n.authorRole ? ` · ${n.authorRole}` : ''}
                </span>
              </div>
              {can('notice', 'edit') && (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openEdit(n)}
                    className="inline-flex items-center gap-1 text-[#5B46F6] hover:underline cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteNotice(n.id)}
                    className="inline-flex items-center gap-1 text-rose-600 hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Archive
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {showCreate && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                {editingNotice ? 'Edit Campus Notice' : 'Publish Campus Notice'}
              </h2>
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handlePublish} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Headline</label>
                <input
                  required
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Sports Day Rehearsal Schedule"
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value as NoticeItem['category'] })
                    }
                    className="w-full h-10 px-2.5 rounded-xl border border-slate-200 text-sm"
                  >
                    <option value="Circular">Circular</option>
                    <option value="Academic">Academic</option>
                    <option value="Event">Event</option>
                    <option value="Urgent">Urgent</option>
                    <option value="Holiday">Holiday</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Audience</label>
                  <input
                    type="text"
                    value={form.audience}
                    onChange={(e) => setForm({ ...form, audience: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Details</label>
                <textarea
                  required
                  rows={3}
                  value={form.summary}
                  onChange={(e) => setForm({ ...form, summary: e.target.value })}
                  className="w-full p-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreate(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
                >
                  {editingNotice ? 'Save Changes' : 'Publish Notice'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export const TransportPage: React.FC = () => {
  const {
    transportRoutes,
    addTransportRoute,
    updateTransportRoute,
    deleteTransportRoute,
    can,
  } = useSchool();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<TransportRoute | null>(null);
  const [form, setForm] = useState({
    routeNo: 'Bus R-05',
    routeName: 'Gachibowli – Madhapur',
    vehicleNo: 'TS-09-UB-4520',
    driverName: 'Venkatesh Goud',
    driverPhone: '+91 98491 22310',
    capacity: 40,
    occupied: 28,
    departureTime: '07:20 AM',
  });

  const openAdd = () => {
    setEditing(null);
    setForm({
      routeNo: `Bus R-0${transportRoutes.length + 1}`,
      routeName: 'Kukatpally – Miyapur',
      vehicleNo: 'TS-09-UB-7712',
      driverName: 'Srinivas Yadav',
      driverPhone: '+91 98491 55210',
      capacity: 40,
      occupied: 26,
      departureTime: '07:15 AM',
    });
    setShowModal(true);
  };

  const openEdit = (route: TransportRoute) => {
    setEditing(route);
    setForm({
      routeNo: route.routeNo,
      routeName: route.routeName,
      vehicleNo: route.vehicleNo,
      driverName: route.driverName,
      driverPhone: route.driverPhone,
      capacity: route.capacity,
      occupied: route.occupied,
      departureTime: route.departureTime,
    });
    setShowModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...form,
      capacity: Number(form.capacity),
      occupied: Number(form.occupied),
    };
    if (editing) {
      updateTransportRoute(editing.id, payload);
    } else {
      addTransportRoute({
        ...payload,
        stops: [
          { name: 'Stop 1 (Main Gate)', eta: '07:20 AM' },
          { name: 'Stop 2 (Junction)', eta: '07:35 AM' },
          { name: 'Stop 3 (Metro)', eta: '07:50 AM' },
          { name: 'VidyaDesk Campus', eta: '08:15 AM' },
        ],
      });
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Campus Transport Fleet</h1>
          <p className="text-sm text-slate-500 mt-1">
            School bus routes across Hyderabad zones, stop ETAs, and driver contacts
          </p>
        </div>

        {can('transport', 'create') && (
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#5B46F6] text-white text-sm font-medium hover:bg-[#4B36E0] cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            Add Bus Route
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {transportRoutes.map((route) => {
          const pct = Math.min(100, Math.round((route.occupied / Math.max(1, route.capacity)) * 100));
          return (
            <div
              key={route.id}
              className="bg-white border border-slate-200/80 rounded-2xl p-6 space-y-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                    <Bus className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {route.routeNo} · {route.routeName}
                    </h3>
                    <p className="text-xs font-mono text-slate-500 mt-0.5">
                      {route.vehicleNo} · Departs {route.departureTime}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums mr-1">
                    {route.occupied}/{route.capacity} Seats
                  </span>
                  {can('transport', 'edit') && (
                    <>
                      <button
                        type="button"
                        onClick={() => openEdit(route)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-[#5B46F6] cursor-pointer"
                        title="Edit route"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteTransportRoute(route.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 cursor-pointer"
                        title="Delete route"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                {route.stops.map((st, idx) => (
                  <div key={st.name} className="rounded-xl bg-[#F7F8FC] p-2.5">
                    <div className="flex items-center gap-1 text-[11px] font-mono text-[#5B46F6]">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span>Stop {idx + 1}</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-800 mt-1 truncate">{st.name}</p>
                    <p className="text-[11px] font-mono text-slate-400 mt-0.5">{st.eta}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                <div className="flex items-center gap-2 text-slate-600">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>
                    Driver: <strong className="text-slate-900">{route.driverName}</strong> (
                    <span className="font-mono">{route.driverPhone}</span>)
                  </span>
                </div>
                <span className="font-mono text-slate-500 tabular-nums">{pct}% Full</span>
              </div>
            </div>
          );
        })}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                {editing ? 'Edit Bus Route' : 'Add Campus Bus Route'}
              </h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Route No</label>
                  <input
                    required
                    type="text"
                    value={form.routeNo}
                    onChange={(e) => setForm({ ...form, routeNo: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Vehicle No</label>
                  <input
                    required
                    type="text"
                    value={form.vehicleNo}
                    onChange={(e) => setForm({ ...form, vehicleNo: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Corridor / Zone</label>
                <input
                  required
                  type="text"
                  value={form.routeName}
                  onChange={(e) => setForm({ ...form, routeName: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Driver Name</label>
                  <input
                    required
                    type="text"
                    value={form.driverName}
                    onChange={(e) => setForm({ ...form, driverName: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Occupied Seats</label>
                  <input
                    type="number"
                    value={form.occupied}
                    onChange={(e) => setForm({ ...form, occupied: Number(e.target.value) })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
                >
                  {editing ? 'Save Changes' : 'Add Route'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export const HostelPage: React.FC = () => {
  const { hostelRooms, addHostelRoom, updateHostelRoom, deleteHostelRoom, can } = useSchool();
  const [blockFilter, setBlockFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<HostelRoom | null>(null);
  const [form, setForm] = useState({
    block: 'Narmada Bhavan (Boys)' as HostelRoom['block'],
    roomNo: 'NB-208',
    floor: 'Second Floor',
    capacity: 4,
    occupied: 2,
    wardenName: 'Sudhakar Reddy',
    wardenPhone: '+91 98490 66110',
    occupantsText: 'Karthik Rao, Pranav Verma',
    messStatus: 'Active' as HostelRoom['messStatus'],
  });

  const blocks = ['All', 'Narmada Bhavan (Boys)', 'Godavari Bhavan (Girls)'];
  const filtered = hostelRooms.filter((r) => blockFilter === 'All' || r.block === blockFilter);

  const openAdd = () => {
    setEditing(null);
    setForm({
      block: 'Narmada Bhavan (Boys)',
      roomNo: `NB-${Math.floor(205 + Math.random() * 40)}`,
      floor: 'Second Floor',
      capacity: 4,
      occupied: 2,
      wardenName: 'Sudhakar Reddy',
      wardenPhone: '+91 98490 66110',
      occupantsText: 'Karthik Rao, Pranav Verma',
      messStatus: 'Active',
    });
    setShowModal(true);
  };

  const openEdit = (room: HostelRoom) => {
    setEditing(room);
    setForm({
      block: room.block,
      roomNo: room.roomNo,
      floor: room.floor,
      capacity: room.capacity,
      occupied: room.occupied,
      wardenName: room.wardenName,
      wardenPhone: room.wardenPhone,
      occupantsText: room.occupants.join(', '),
      messStatus: room.messStatus,
    });
    setShowModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const occupants = form.occupantsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const payload = {
      block: form.block,
      roomNo: form.roomNo,
      floor: form.floor,
      capacity: Number(form.capacity),
      occupied: occupants.length || Number(form.occupied),
      wardenName: form.wardenName,
      wardenPhone: form.wardenPhone,
      occupants,
      messStatus: form.messStatus,
    };
    if (editing) {
      updateHostelRoom(editing.id, payload);
    } else {
      addHostelRoom(payload);
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Residential Hostel Blocks</h1>
          <p className="text-sm text-slate-500 mt-1">
            Dormitory occupancy, student room allocation, and warden contacts
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1.5">
            {blocks.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBlockFilter(b)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer ${
                  blockFilter === b
                    ? 'bg-[#EFEAFF] text-[#5B46F6]'
                    : 'bg-white border border-slate-200 text-slate-600'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
          {can('hostel', 'create') && (
            <button
              type="button"
              onClick={openAdd}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Room
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((room) => (
          <div
            key={room.id}
            className="bg-white border border-slate-200/80 rounded-2xl p-6 space-y-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                  <BedDouble className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Room {room.roomNo} · {room.block}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {room.floor} · Mess: {room.messStatus}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-xs font-semibold text-slate-800 tabular-nums mr-1">
                  {room.occupied}/{room.capacity} Beds
                </span>
                {can('hostel', 'edit') && (
                  <>
                    <button
                      type="button"
                      onClick={() => openEdit(room)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-[#5B46F6] cursor-pointer"
                      title="Edit room"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteHostelRoom(room.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 cursor-pointer"
                      title="Delete room"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="space-y-1.5 border-y border-slate-100 py-3">
              <p className="text-xs font-medium text-slate-400">Assigned Residents</p>
              <p className="text-sm text-slate-800">{room.occupants.join(' · ') || 'Vacant'}</p>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Warden: {room.wardenName}</span>
              <span className="font-mono">{room.wardenPhone}</span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                {editing ? 'Edit Hostel Room' : 'Add Hostel Room'}
              </h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Hostel Block</label>
                <select
                  value={form.block}
                  onChange={(e) => setForm({ ...form, block: e.target.value as HostelRoom['block'] })}
                  className="w-full h-10 px-2.5 rounded-xl border border-slate-200 text-sm"
                >
                  <option value="Narmada Bhavan (Boys)">Narmada Bhavan (Boys)</option>
                  <option value="Godavari Bhavan (Girls)">Godavari Bhavan (Girls)</option>
                </select>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Room No</label>
                  <input
                    required
                    type="text"
                    value={form.roomNo}
                    onChange={(e) => setForm({ ...form, roomNo: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Capacity</label>
                  <input
                    type="number"
                    min={1}
                    value={form.capacity}
                    onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Mess</label>
                  <select
                    value={form.messStatus}
                    onChange={(e) =>
                      setForm({ ...form, messStatus: e.target.value as HostelRoom['messStatus'] })
                    }
                    className="w-full h-10 px-2 rounded-xl border border-slate-200 text-sm"
                  >
                    <option value="Active">Active</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Residents (comma-separated)
                </label>
                <input
                  type="text"
                  value={form.occupantsText}
                  onChange={(e) => setForm({ ...form, occupantsText: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#5B46F6] text-white text-xs font-semibold hover:bg-[#4B36E0] cursor-pointer"
                >
                  {editing ? 'Save Room' : 'Add Room'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
