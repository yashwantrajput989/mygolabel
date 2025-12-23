import { LabelContext, LabelSize } from '@/context/WizardContext';

export const BUSINESS_CONTEXTS: LabelContext[] = [
  {
    id: 'outbound-delivery',
    name: 'Outbound Delivery',
    entity: 'Delivery',
    fields: [
      { name: 'Delivery Number', type: 'string', path: 'Delivery.Number' },
      { name: 'Ship-To Name', type: 'string', path: 'Delivery.ShipToName' },
      { name: 'Ship-To Address', type: 'string', path: 'Delivery.ShipToAddress' },
      { name: 'Ship-To City', type: 'string', path: 'Delivery.ShipToCity' },
      { name: 'Ship-To Postal Code', type: 'string', path: 'Delivery.ShipToPostal' },
      { name: 'Ship-From Name', type: 'string', path: 'Delivery.ShipFromName' },
      { name: 'Ship-From Address', type: 'string', path: 'Delivery.ShipFromAddress' },
      { name: 'Purchase Order', type: 'string', path: 'Delivery.PurchaseOrder' },
      { name: 'Carrier Code', type: 'string', path: 'Delivery.CarrierCode' },
      { name: 'PRO Number', type: 'string', path: 'Delivery.PRONumber' },
      { name: 'Bill of Lading', type: 'string', path: 'Delivery.BillOfLading' },
    ],
  },
  {
    id: 'handling-unit',
    name: 'Handling Unit (HU)',
    entity: 'HU',
    fields: [
      { name: 'HU Number', type: 'string', path: 'HU.Number' },
      { name: 'SSCC-18', type: 'barcode', path: 'HU.SSCC18' },
      { name: 'Pallet ID', type: 'string', path: 'HU.PalletID' },
      { name: 'Weight', type: 'number', path: 'HU.Weight' },
      { name: 'Contents', type: 'string', path: 'HU.Contents' },
    ],
  },
  {
    id: 'warehouse-order',
    name: 'Warehouse Order',
    entity: 'WarehouseOrder',
    fields: [
      { name: 'Order Number', type: 'string', path: 'WarehouseOrder.Number' },
      { name: 'Source Bin', type: 'string', path: 'WarehouseOrder.SourceBin' },
      { name: 'Destination Bin', type: 'string', path: 'WarehouseOrder.DestBin' },
      { name: 'Product', type: 'string', path: 'WarehouseOrder.Product' },
      { name: 'Quantity', type: 'number', path: 'WarehouseOrder.Quantity' },
    ],
  },
  {
    id: 'shipment',
    name: 'Shipment',
    entity: 'Shipment',
    fields: [
      { name: 'Shipment ID', type: 'string', path: 'Shipment.ID' },
      { name: 'Carrier', type: 'string', path: 'Shipment.Carrier' },
      { name: 'Tracking Number', type: 'barcode', path: 'Shipment.TrackingNumber' },
      { name: 'Ship Date', type: 'date', path: 'Shipment.ShipDate' },
      { name: 'Service Level', type: 'string', path: 'Shipment.ServiceLevel' },
    ],
  },
];

export const LABEL_SIZES: LabelSize[] = [
  { id: '4x6', name: '4" × 6"', width: 4, height: 6 },
  { id: '4x8', name: '4" × 8"', width: 4, height: 8 },
  { id: '2x4', name: '2" × 4"', width: 2, height: 4 },
  { id: '4x3', name: '4" × 3"', width: 4, height: 3 },
];

export const BARCODE_TYPES = [
  { id: 'code128', name: 'Code 128', description: 'Most flexible, alphanumeric' },
  { id: 'code39', name: 'Code 39', description: 'Legacy systems, alphanumeric' },
  { id: 'itf14', name: 'ITF-14', description: 'Logistics & cartons, numeric' },
  { id: 'qr', name: 'QR Code', description: '2D, high data capacity' },
] as const;
