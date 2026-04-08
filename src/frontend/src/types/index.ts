import type { ExternalBlob } from "../backend";

export interface FilmChartEntry {
  id: bigint;
  filmBrand: string;
  d76StockTime: string;
  d76OneToOneTime: string;
  ecoProDevTime: string;
  preSoakTime: bigint;
  preSoakNotes: string;
  fixerTime: number;
  fixerAgitationNote: string;
  washTime: bigint;
  washNotes: string;
  hypoclearTime: number;
  hypoclearAgitationNote: string;
  finalWashTime: bigint;
  finalWashNotes: string;
  photoFloTime: number;
  photoFloAgitationNote: string;
  dryTime: bigint;
  dryNotes: string;
}

export interface GuideMetadata {
  id: bigint;
  title: string;
  description?: string;
  uploadDate: bigint;
  fileKey: ExternalBlob;
  filename: string;
}

export interface ResourceLinks {
  microsoftFormsUrl: string;
  cheqroomUrl: string;
}

export type { ExternalBlob };
