import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Project, BomItem, PurchaseOrder, Receipt } from './models';

/**
 * Central API service for all HTTP operations.
 * Uses environment configuration for the base URL.
 */
@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  // Projects
  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.baseUrl}/projects`)
      .pipe(catchError(this.handleError));
  }

  getProject(id: number): Observable<Project> {
    return this.http.get<Project>(`${this.baseUrl}/projects/${id}`)
      .pipe(catchError(this.handleError));
  }

  // BOM Items
  getBomItems(): Observable<BomItem[]> {
    return this.http.get<BomItem[]>(`${this.baseUrl}/bomItems`)
      .pipe(catchError(this.handleError));
  }

  getBomItemsByProject(projectId: number): Observable<BomItem[]> {
    return this.http.get<BomItem[]>(`${this.baseUrl}/bomItems?projectId=${projectId}`)
      .pipe(catchError(this.handleError));
  }

  updateBomItem(id: number, updates: Partial<BomItem>): Observable<BomItem> {
    return this.http.patch<BomItem>(`${this.baseUrl}/bomItems/${id}`, updates)
      .pipe(catchError(this.handleError));
  }

  // Purchase Orders
  getPurchaseOrders(): Observable<PurchaseOrder[]> {
    return this.http.get<PurchaseOrder[]>(`${this.baseUrl}/purchaseOrders`)
      .pipe(catchError(this.handleError));
  }

  getPurchaseOrdersByProject(projectId: number): Observable<PurchaseOrder[]> {
    return this.http.get<PurchaseOrder[]>(`${this.baseUrl}/purchaseOrders?projectId=${projectId}`)
      .pipe(catchError(this.handleError));
  }

  updatePurchaseOrder(id: number, updates: Partial<PurchaseOrder>): Observable<PurchaseOrder> {
    return this.http.patch<PurchaseOrder>(`${this.baseUrl}/purchaseOrders/${id}`, updates)
      .pipe(catchError(this.handleError));
  }

  // Receipts
  getReceipts(): Observable<Receipt[]> {
    return this.http.get<Receipt[]>(`${this.baseUrl}/receipts`)
      .pipe(catchError(this.handleError));
  }

  getReceiptsByPurchaseOrder(purchaseOrderId: number): Observable<Receipt[]> {
    return this.http.get<Receipt[]>(`${this.baseUrl}/receipts?purchaseOrderId=${purchaseOrderId}`)
      .pipe(catchError(this.handleError));
  }

  createReceipt(receipt: Omit<Receipt, 'id'>): Observable<Receipt> {
    return this.http.post<Receipt>(`${this.baseUrl}/receipts`, receipt)
      .pipe(catchError(this.handleError));
  }

  /**
   * Central error handler for HTTP requests.
   * Returns a user-friendly error message.
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An error occurred while communicating with the server.';
    
    if (error.status === 0) {
      errorMessage = 'Unable to connect to the server. Please ensure the API server is running.';
    } else if (error.status === 404) {
      errorMessage = 'The requested resource was not found.';
    } else if (error.status >= 500) {
      errorMessage = 'Server error. Please try again later.';
    }

    console.error('API Error:', error);
    return throwError(() => new Error(errorMessage));
  }
}
