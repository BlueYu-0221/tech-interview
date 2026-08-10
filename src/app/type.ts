export interface ProductRow {
  SKU: string;
  SPU: string;
  ProductName: string;
  Barcode: string;
  DosageType: string;
  ProductType: string;
  Size: string;
  Schedule: string;
  MaxStoragePerContainer: string;
  TGACategory: string;
  RRP: string;
  Status: string;
  Date: string;
  Volumetric_GrossWeight: string;
  length: string;
  width: string;
  height: string;
  volume: string;
  weight: string;
  RouteOfAdministration: string;
  PlantSpecies: string;
  Spectrum: string;
  StrainLineage: string;
  WarningThreshold: string;
  ETA: string;
  Description: string;
}

export interface Order {
  OrderNo: string;
  OrderDate: string;
  Status: string;
  CompanyName: string;
  CustomerName: string;
  PhoneNumber: string;
  Email: string;
  Address: string;
}

export interface OrderItem {
  SKU: string;
  QTY: number;
  AssignedTracking: string;
  OrderNo: string;
}

export interface OrderDetail {
  OrderNo: string;
  OrderDate: string;
  OrderStatus: string;
  CompanyName: string;
  CustomerName: string;
  PhoneNumber: string;
  Email: string;
  Address: string;
  SKU: string;
  ProductName: string;
  Barcode: string;
  Size: string;
  Schedule: string;
  RRP: string;
  DosageType: string;
  ProductType: string;
  PlantSpecies: string;
  Spectrum: string;
  StrainLineage: string;
  Description: string;
  QTY: number;
  AssignedTracking: string;
}

export interface TrackingItem {
  AssignedTracking: string;
  TrackingNo: string;
  LogisticsCompany: string;
}
