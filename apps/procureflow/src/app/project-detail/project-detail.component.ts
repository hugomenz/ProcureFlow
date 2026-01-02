import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../core/api.service';
import { NotificationService } from '../core/notification.service';
import { Project, BomItem, PurchaseOrder, Receipt } from '../core/models';

/**
 * Project detail page showing BOM, Purchase Orders, and Receipts tabs.
 */
@Component({
  selector: 'app-project-detail',
  templateUrl: './project-detail.component.html',
  styleUrls: ['./project-detail.component.scss']
})
export class ProjectDetailComponent implements OnInit {
  project: Project | null = null;
  bomItems: BomItem[] = [];
  purchaseOrders: PurchaseOrder[] = [];
  receipts: Receipt[] = [];
  
  loading = true;
  bomLoading = true;
  poLoading = true;
  receiptsLoading = true;
  
  error = false;
  searchQuery = '';
  filteredBomItems: BomItem[] = [];

  displayedBomColumns = ['code', 'description', 'quantity', 'leadTime', 'supplier', 'status'];
  displayedPoColumns = ['id', 'supplier', 'items', 'status', 'expectedDate'];
  displayedReceiptColumns = ['id', 'date', 'items'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: ApiService,
    private notification: NotificationService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) {
      this.router.navigate(['/projects']);
      return;
    }

    const projectId = parseInt(idParam, 10);
    this.loadProject(projectId);
    this.loadBomItems(projectId);
    this.loadPurchaseOrders(projectId);
    // Receipts are loaded via loadReceiptsForOrders after purchase orders complete
  }

  private loadProject(id: number): void {
    this.api.getProject(id).subscribe({
      next: (project) => {
        this.project = project;
        this.loading = false;
      },
      error: (err) => {
        this.notification.error(err.message);
        this.loading = false;
        this.error = true;
      }
    });
  }

  private loadBomItems(projectId: number): void {
    this.bomLoading = true;
    this.api.getBomItemsByProject(projectId).subscribe({
      next: (items) => {
        this.bomItems = items;
        this.filteredBomItems = items;
        this.bomLoading = false;
      },
      error: (err) => {
        this.notification.error('Failed to load BOM items');
        this.bomLoading = false;
      }
    });
  }

  private loadPurchaseOrders(projectId: number): void {
    this.poLoading = true;
    this.api.getPurchaseOrdersByProject(projectId).subscribe({
      next: (orders) => {
        this.purchaseOrders = orders;
        this.poLoading = false;
        // Load receipts for these purchase orders
        this.loadReceiptsForOrders(orders);
      },
      error: (err) => {
        this.notification.error('Failed to load purchase orders');
        this.poLoading = false;
      }
    });
  }

  private loadReceiptsForOrders(orders: PurchaseOrder[]): void {
    const poIds = orders.map(po => po.id);
    this.api.getReceipts().subscribe({
      next: (receipts) => {
        this.receipts = receipts.filter(r => poIds.includes(r.purchaseOrderId));
        this.receiptsLoading = false;
      },
      error: () => {
        this.receiptsLoading = false;
      }
    });
  }

  onSearchBom(query: string): void {
    this.searchQuery = query.toLowerCase();
    if (!this.searchQuery) {
      this.filteredBomItems = this.bomItems;
    } else {
      this.filteredBomItems = this.bomItems.filter(item =>
        item.code.toLowerCase().includes(this.searchQuery) ||
        item.description.toLowerCase().includes(this.searchQuery) ||
        item.supplier.toLowerCase().includes(this.searchQuery)
      );
    }
  }

  isLongLeadTime(item: BomItem): boolean {
    return item.leadTimeWeeks >= 4;
  }

  goBack(): void {
    this.router.navigate(['/projects']);
  }

  getPoItemCount(po: PurchaseOrder): number {
    return po.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  getReceiptItemCount(receipt: Receipt): number {
    return receipt.itemReceipts.reduce((sum, item) => sum + item.quantity, 0);
  }
}
