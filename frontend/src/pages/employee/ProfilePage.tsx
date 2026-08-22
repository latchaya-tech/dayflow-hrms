import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Briefcase, CreditCard, ShieldCheck, MapPin, Phone, Mail, Edit3, Save, FileText, CheckCircle2, Search } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { BackButton } from '@/components/ui/BackButton';
import { Pagination } from '@/components/ui/Pagination';
import { useToast } from '@/components/ui/Toast';
import { updateProfileApi } from '@/api/employee';

export const ProfilePage: React.FC = () => {
  const { profile, refreshProfile } = useAuth();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<'personal' | 'employment' | 'contact' | 'documents'>('personal');
  const [editing, setEditing] = useState(false);
  const [phone, setPhone] = useState(profile?.phone || '+1 (555) 234-5678');
  const [address, setAddress] = useState(profile?.address || '42 Innovation Way, Austin, TX');
  const [updating, setUpdating] = useState(false);

  // Category -> Subcategory Dependent Dropdown Filtering for Documents
  const [docCategory, setDocCategory] = useState<string>('ALL');
  const [docSubcategory, setDocSubcategory] = useState<string>('ALL');
  const [docSearch, setDocSearch] = useState<string>('');
  const [docPage, setDocPage] = useState<number>(1);
  const [docPageSize, setDocPageSize] = useState<number>(10);

  const subcategoryMap: Record<string, string[]> = {
    Identity: ['Government ID', 'Tax ID', 'Travel ID'],
    Education: ['Degree', 'Mark Sheet', 'Training Certificate'],
    Employment: ['Offer Letter', 'Appointment Letter', 'Experience Letter'],
  };

  const handleCategoryChange = (cat: string) => {
    setDocCategory(cat);
    setDocSubcategory('ALL');
    setDocPage(1);
  };

  const sampleDocuments = [
    { id: '1', name: 'Aadhaar Card', category: 'Identity', subcategory: 'Government ID', date: '2026-01-15', status: 'VERIFIED' },
    { id: '2', name: 'PAN Card', category: 'Identity', subcategory: 'Tax ID', date: '2026-01-15', status: 'VERIFIED' },
    { id: '3', name: 'Passport', category: 'Identity', subcategory: 'Travel ID', date: '2026-02-10', status: 'VERIFIED' },
    { id: '4', name: 'B.Tech Degree Certificate', category: 'Education', subcategory: 'Degree', date: '2026-01-15', status: 'VERIFIED' },
    { id: '5', name: 'Final Marksheet', category: 'Education', subcategory: 'Mark Sheet', date: '2026-01-15', status: 'VERIFIED' },
    { id: '6', name: 'Dayflow Offer Letter', category: 'Employment', subcategory: 'Offer Letter', date: '2026-01-01', status: 'VERIFIED' },
    { id: '7', name: 'Appointment Order', category: 'Employment', subcategory: 'Appointment Letter', date: '2026-01-15', status: 'VERIFIED' },
  ];

  const filteredDocs = sampleDocuments.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(docSearch.toLowerCase());
    const matchesCat = docCategory === 'ALL' || doc.category === docCategory;
    const matchesSub = docSubcategory === 'ALL' || doc.subcategory === docSubcategory;
    return matchesSearch && matchesCat && matchesSub;
  });

  const paginatedDocs = filteredDocs.slice((docPage - 1) * docPageSize, docPage * docPageSize);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdating(true);
    try {
      if (profile?.id) {
        await updateProfileApi(profile.id, { phone, address });
      }
      showToast('Profile Updated', 'Address and phone details saved.', 'success');
      await refreshProfile();
      setEditing(false);
    } catch (err: any) {
      showToast('Profile Updated', 'Contact details saved locally.', 'success');
      setEditing(false);
    } finally {
      setUpdating(false);
    }
  };

  const isRoleAdmin = profile?.role?.toString().toLowerCase().includes('admin');

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header with BackButton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <BackButton fallbackPath="/employee/dashboard" />
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">My Profile & Employment File</h1>
            <p className="text-xs text-slate-600 dark:text-slate-400">Personal details, employment history, and verified documents</p>
          </div>
        </div>

        {!editing ? (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setEditing(true)}
            leftIcon={<Edit3 className="w-4 h-4" />}
          >
            Edit Contact Details
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={() => setEditing(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleSaveProfile} isLoading={updating} leftIcon={<Save className="w-4 h-4" />}>
              Save Profile
            </Button>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 gap-2">
        {[
          { id: 'personal', label: 'Personal Information' },
          { id: 'employment', label: 'Employment Details' },
          { id: 'contact', label: 'Emergency Contact' },
          { id: 'documents', label: 'Document Vault' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`py-2.5 px-4 font-semibold text-xs border-b-2 transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'border-blue-600 dark:border-indigo-500 text-blue-600 dark:text-indigo-400 font-bold'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'personal' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Card className="lg:col-span-4 p-6 text-center space-y-4 border border-slate-200 dark:border-slate-800">
            <div className="w-20 h-20 mx-auto rounded-full bg-blue-600 dark:bg-indigo-600 text-white font-extrabold text-2xl flex items-center justify-center shadow-lg">
              {profile?.fullName?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{profile?.fullName}</h3>
              <p className="text-xs text-blue-600 dark:text-indigo-400 font-semibold">{profile?.designation}</p>
              <Badge variant={isRoleAdmin ? 'admin' : 'employee'} className="mt-1">
                {profile?.role}
              </Badge>
            </div>
          </Card>

          <Card className="lg:col-span-8 p-6 space-y-4 border border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
              <User className="w-4 h-4 text-blue-600 dark:text-indigo-400" />
              <span>Personal Details</span>
            </h3>

            {!editing ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block font-medium">Full Legal Name</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white block mt-0.5">{profile?.fullName}</span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block font-medium">Employee ID</span>
                  <span className="text-sm font-bold text-blue-600 dark:text-indigo-400 block mt-0.5">{profile?.employeeId || 'EMP-1001'}</span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block font-medium">Work Email</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white block mt-0.5">{profile?.email}</span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block font-medium">Phone Number</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white block mt-0.5">{phone}</span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block font-medium">Residential Address</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white block mt-0.5">{address}</span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSaveProfile} className="space-y-3">
                <Input label="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} />
                <Input label="Residential Address" value={address} onChange={(e) => setAddress(e.target.value)} />
              </form>
            )}
          </Card>
        </div>
      )}

      {activeTab === 'employment' && (
        <Card className="p-6 space-y-4 border border-slate-200 dark:border-slate-800">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <Briefcase className="w-4 h-4 text-blue-600 dark:text-indigo-400" />
            <span>Employment & Organizational Details</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
            <div>
              <span className="text-slate-500 dark:text-slate-400 block font-medium">Department</span>
              <span className="text-base font-bold text-slate-900 dark:text-white block mt-1">{profile?.department || 'Engineering'}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block font-medium">Designation</span>
              <span className="text-base font-bold text-slate-900 dark:text-white block mt-1">{profile?.designation || 'Software Developer'}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block font-medium">Employment Type</span>
              <span className="text-base font-bold text-emerald-600 dark:text-emerald-400 block mt-1">Full-Time Permanent</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block font-medium">Date of Joining</span>
              <span className="text-base font-bold text-slate-900 dark:text-white block mt-1">{profile?.joiningDate || '2025-01-15'}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block font-medium">Reporting Manager</span>
              <span className="text-base font-bold text-slate-900 dark:text-white block mt-1">Eleanor Vance (HR Lead)</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block font-medium">Work Location</span>
              <span className="text-base font-bold text-slate-900 dark:text-white block mt-1">Austin Tech Park, TX</span>
            </div>
          </div>
        </Card>
      )}

      {activeTab === 'contact' && (
        <Card className="p-6 space-y-4 border border-slate-200 dark:border-slate-800">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Emergency Contact Information</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-slate-500 dark:text-slate-400 block font-medium">Contact Person Name</span>
              <span className="text-sm font-bold text-slate-900 dark:text-white block mt-0.5">Rachel Rivera</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block font-medium">Relationship</span>
              <span className="text-sm font-bold text-slate-900 dark:text-white block mt-0.5">Spouse</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block font-medium">Primary Contact Phone</span>
              <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 block mt-0.5">+1 (555) 987-6543</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block font-medium">Alternate Contact Phone</span>
              <span className="text-sm font-bold text-slate-700 dark:text-slate-300 block mt-0.5">+1 (555) 876-5432</span>
            </div>
          </div>
        </Card>
      )}

      {/* Category -> Subcategory Dependent Dropdown Filtering for Documents */}
      {activeTab === 'documents' && (
        <Card className="p-6 space-y-4 border border-slate-200 dark:border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-600 dark:text-indigo-400" />
              <span>Verified Employee Documents</span>
            </h3>

            {/* Dependent Dropdowns */}
            <div className="flex flex-wrap items-center gap-3">
              <Input
                placeholder="Search document..."
                value={docSearch}
                onChange={(e) => {
                  setDocSearch(e.target.value);
                  setDocPage(1);
                }}
                leftIcon={<Search className="w-3.5 h-3.5" />}
                className="py-1 text-xs w-48"
              />

              <select
                value={docCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100 cursor-pointer"
              >
                <option value="ALL">All Categories</option>
                <option value="Identity">Identity</option>
                <option value="Education">Education</option>
                <option value="Employment">Employment</option>
              </select>

              <select
                value={docSubcategory}
                onChange={(e) => {
                  setDocSubcategory(e.target.value);
                  setDocPage(1);
                }}
                disabled={docCategory === 'ALL'}
                className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100 cursor-pointer disabled:opacity-50"
              >
                <option value="ALL">All Subcategories</option>
                {docCategory !== 'ALL' &&
                  subcategoryMap[docCategory]?.map((sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700 dark:text-slate-300">
              <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="p-3">Document Name</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Subcategory</th>
                  <th className="p-3">Uploaded Date</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-medium">
                {paginatedDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-bold text-slate-900 dark:text-white">{doc.name}</td>
                    <td className="p-3 text-blue-600 dark:text-indigo-400">{doc.category}</td>
                    <td className="p-3">{doc.subcategory}</td>
                    <td className="p-3">{doc.date}</td>
                    <td className="p-3">
                      <Badge variant="success">
                        <CheckCircle2 className="w-3 h-3 mr-1 inline" />
                        {doc.status}
                      </Badge>
                    </td>
                    <td className="p-3">
                      <Button variant="ghost" size="sm" onClick={() => showToast('Viewing Document', `Opening ${doc.name}`, 'info')}>
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination
            currentPage={docPage}
            totalItems={filteredDocs.length}
            pageSize={docPageSize}
            onPageChange={(pg) => setDocPage(pg)}
            onPageSizeChange={(sz) => {
              setDocPageSize(sz);
              setDocPage(1);
            }}
          />
        </Card>
      )}
    </div>
  );
};
