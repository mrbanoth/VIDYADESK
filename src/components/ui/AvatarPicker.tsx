import React, { useRef } from 'react';
import { Camera, Upload } from 'lucide-react';
import { AVATARS } from '../../data/mockData';
import { Avatar } from './Avatar';

interface AvatarPickerProps {
  value: string;
  name: string;
  onChange: (newAvatar: string) => void;
}

const PRESET_PORTRAITS = [
  { label: 'Principal', url: AVATARS.principal },
  { label: 'Faculty', url: AVATARS.teacherFemale },
  { label: 'Scholar F', url: AVATARS.studentGirl },
  { label: 'Scholar M', url: AVATARS.studentBoy },
  { label: 'Parent', url: AVATARS.parentMale },
  { label: 'Staff', url: AVATARS.staffFemale },
];

export const AvatarPicker: React.FC<AvatarPickerProps> = ({ value, name, onChange }) => {
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="rounded-2xl bg-[#F7F8FC] border border-slate-200/80 p-3.5 space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar src={value} name={name || 'User'} size="lg" />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#5B46F6] text-white flex items-center justify-center shadow-xs hover:bg-[#4B36E0] cursor-pointer"
              title="Upload photo"
            >
              <Camera className="w-3 h-3" />
            </button>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-900">Profile Photo</p>
            <p className="text-[11px] text-slate-500">
              Upload your own photo or pick an Indian portrait
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="min-h-[34px] px-3 rounded-xl border border-slate-200 bg-white hover:border-[#5B46F6] text-xs font-semibold text-slate-700 hover:text-[#5B46F6] inline-flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <Upload className="w-3.5 h-3.5" />
          Upload
        </button>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
        {PRESET_PORTRAITS.map((p) => {
          const selected = value === p.url;
          return (
            <button
              key={p.url}
              type="button"
              onClick={() => onChange(p.url)}
              className={`p-1 rounded-full transition-all cursor-pointer shrink-0 ${
                selected ? 'ring-2 ring-[#5B46F6] ring-offset-1' : 'opacity-80 hover:opacity-100'
              }`}
              title={`Use ${p.label} portrait`}
            >
              <Avatar src={p.url} name={p.label} size="sm" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
