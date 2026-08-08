import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISettings extends Document {
  siteName: string;
  branding: {
    logoUrl?: string;
    primaryColor?: string;
    description?: string;
  };
  registrationEnabled: boolean;
  adsEnabled: boolean;
  adSenseCode?: string;
  maintenanceMode: boolean;
  aiSettings: {
    enabled: boolean;
    defaultModel: string;
    maxTokensPerRequest: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const SettingsSchema = new Schema<ISettings>(
  {
    siteName: { type: String, default: 'UniMind' },
    branding: {
      logoUrl: { type: String, default: '/logo.png' },
      primaryColor: { type: String, default: '#0284c7' },
      description: { type: String, default: 'المنصة الذكية للطلاب الجامعيين' },
    },
    registrationEnabled: { type: Boolean, default: true },
    adsEnabled: { type: Boolean, default: false },
    adSenseCode: { type: String, default: '' },
    maintenanceMode: { type: Boolean, default: false },
    aiSettings: {
      enabled: { type: Boolean, default: true },
      defaultModel: { type: String, default: 'gemini-1.5-flash' },
      maxTokensPerRequest: { type: Number, default: 2048 },
    },
  },
  { timestamps: true }
);

const Settings: Model<ISettings> = mongoose.models.Settings || mongoose.model<ISettings>('Settings', SettingsSchema);
export default Settings;
