/**
 * Typed interfaces for the ProcureFlow data models.
 * These match the structure in server/db.json.
 */

export interface Project {
  id: number;
  name: string;
  description: string;
  dueDate: string;
}

export interface BomItem {
  id: number;
  projectId: number;
  code: string;
  description: string;
  quantity: number;
  leadTimeWeeks: number;
  supplier: string;
  status: BomItemStatus;
}

export type BomItemStatus = 'Pending' | 'Requested' | 'Ordered' | 'Confirmed' | 'In Transit' | 'Received';

export interface PurchaseOrderItem {
  bomItemId: number;
  quantity: number;
}

export interface PurchaseOrder {
  id: number;
  projectId: number;
  supplier: string;
  items: PurchaseOrderItem[];
  status: string;
  expectedDate: string;
}

export interface ItemReceipt {
  bomItemId: number;
  quantity: number;
}

export interface Receipt {
  id: number;
  purchaseOrderId: number;
  itemReceipts: ItemReceipt[];
  date: string;
}

/**
 * Risk alert model for displaying items that need attention.
 */
export interface RiskAlert {
  item: BomItem;
  severity: 'high' | 'medium' | 'low';
  reason: string;
}
