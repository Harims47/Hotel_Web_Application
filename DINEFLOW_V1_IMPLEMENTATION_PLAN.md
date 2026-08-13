# DineFlow Restaurant OS: V1 Integration Implementation Plan

This document establishes the step-by-step implementation order to wire DineFlow's mock components into a connected, functional single-operation restaurant management platform.

---

## Business Dependency Order

The implementation is structured into 5 sequential phases:
1. **Phase 1 — Data Foundation**: Standardize storage keys and catalog links to establish a solid database baseline.
2. **Phase 2 — POS &rarr; Kitchen**: Route orders to the kitchen displays immediately when placed, before payment.
3. **Phase 3 — POS &rarr; Payment &rarr; Core Records**: Settle sales and trigger downstream updates in Finance cashier drawers, Inventory stock deductions, CRM customer visits, and Table state changes.
4. **Phase 4 — Purchasing &rarr; Inventory**: Map incoming supplier deliveries to increase raw ingredient stock levels.
5. **Phase 5 — Finance + Reports**: Replace all hardcoded values in financial reconciliations and report previews with data compiled from live transactions.

---

## Phase 1 — Data Foundation

Establishing a consistent data baseline across all stores:

### 1. Standardize Inventory Key Mismatch
* **Files to Modify**:
  * [purchasingStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/purchasing/store/purchasingStore.ts#L231)
* **Changes**:
  * Replace the local storage key `'sri_inventory_items'` inside `receiveGoods()` with the correct inventory store key `'dineflow_inventory_items'`.
  * Ensure the item updates align with the data structure in [inventoryStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/inventory/store/inventoryStore.ts).

### 2. POS Menu Catalog Synchronization
* **Files to Modify**:
  * POS Center panel page ([POSCenterPanel.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/components/POSCenterPanel.tsx)).
* **Changes**:
  * Confirm that all category listings and item cards query the shared `menuStore` (`sri_menu_items`) instead of local mock files.

---

## Phase 2 — POS &rarr; Kitchen

Ensure Kitchen Order Tickets (KOTs) reach the kitchen displays immediately when placed, before payment is completed.

### 3. Connect POS KOT to Kitchen display Queue
* **Files to Modify**:
  * [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts#L318)
  * [kitchenStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/kitchen/store/kitchenStore.ts#L63)
* **Changes**:
  * Update `placeKOT()` inside `cartStore.ts` to append KOT details directly to `dineflow_kitchen_orders` in local storage, rather than writing to the isolated dashboard queue.
  * Ensure the KDS page `loadTicketsFromPOS()` scans `dineflow_kitchen_orders` for active cooking KOT tickets instead of reading from paid recent orders.
  * When a cook marks a ticket as `completed` inside KDS, transition its status in `dineflow_kitchen_orders` to served.
  * **Important Workflows Decoupling**: Marking tickets as preparing, ready, or completed in KDS does **not** block payments or checkouts in the POS. POS order carts can be billed and checked out regardless of active kitchen status.

### 4. Restore Correct Menu Prices on Table Reloads
* **Files to Modify**:
  * [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts#L185)
* **Changes**:
  * Update `setSelectedTableId()` inside `cartStore.ts`. When recovering occupied table drafts from the kitchen queue, query `menuStore` to load the actual item price, instead of applying the hardcoded ₹100 mock estimate.

---

## Phase 3 — POS &rarr; Payment &rarr; Core Records

Trigger downstream updates in other modules immediately upon payment settlement:

### 5. Settle POS Payments in Cashier Shifts Drawer
* **Files to Modify**:
  * [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts#L433)
* **Changes**:
  * Update `completePayment()` inside `cartStore.ts`.
  * Retrieve the active open cashier shift drawer from [financeStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/finance/store/financeStore.ts).
  * Increment the drawer shift's `cashReceived`, `expectedClosing`, or card/UPI balances depending on the checkout payment method.
  * **Closing expected calculation rule**: Expected sales for Cash/Card/UPI are compiled automatically from POS transaction logs, preventing manual re-entry by cashiers during closures.

### 6. Deduct Stock Levels per Recipe Mappings
* **Files to Modify**:
  * [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts#L433)
* **Changes**:
  * Ensure `deductIngredientsForOrder()` inside `inventoryStore.ts` is triggered upon POS payment completion, using the standardized `'dineflow_inventory_items'` key to deduct ingredients based on recipes.

### 7. Log Transaction details to Customer Visit History
* **Files to Modify**:
  * [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts#L433)
* **Changes**:
  * Update `completePayment()`. If a customer profile is linked to the order, query `crmStore` to increment visit counts and add the transaction total directly to the customer's total spend.
  * **Explicitly exclude** loyalty points calculations.

### 8. Release Seated Tables to Cleaning
* **Files to Modify**:
  * [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts#L512)
* **Changes**:
  * Ensure payment completion updates the table status in `restaurantStore` to `cleaning` instead of skipping to `available`.

---

## Phase 4 — Purchasing &rarr; Inventory

Establish stock replenishment loops:

### 9. Increment stock levels on Goods Receipt (GRN)
* **Files to Modify**:
  * [purchasingStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/purchasing/store/purchasingStore.ts#L212)
* **Changes**:
  * Align the stock increment updates inside `receiveGoods()` to write directly to `'dineflow_inventory_items'` in local storage.

---

## Phase 5 — Finance + Reports

Replace mock summaries with dynamic transaction reports:

### 10. Query Live Sales Invoices for Reconciliation
* **Files to Modify**:
  * [SalesReconciliation.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/finance/components/SalesReconciliation.tsx#L14)
* **Changes**:
  * Replace the static expected cash, card, and UPI totals.
  * Query `cartStore.getState().recentOrders` (`dineflow_recent_orders`) and compile the sum of orders filtered by payment method type for the active shift.

### 11. Automate Operations Reports Previews
* **Files to Modify**:
  * [ReportViewer.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/reports/components/ReportViewer.tsx#L169)
* **Changes**:
  * Replace the static receipt preview text.
  * Query live data from the stores to calculate actual total sales, net taxes (CGST/SGST), and operating expenses.

---

## Verification Plan

### Phase 1 Verification: Data Foundation
* Verify that changing an item price in [Menu Management](file:///d:/Scripters%20Zone/Hotel_V2/src/features/menu/pages/MenuManagementPage.tsx) immediately updates the item price in the [POS](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/pages/POSPage.tsx) grid view.

### Phase 2 Verification: POS &rarr; Kitchen Sync
* Open POS page and Kitchen KDS page in side-by-side browser windows.
* Add items to Table 6 and click "Place KOT".
* **Success Criteria**: The KOT ticket must appear in the KDS queue under `pending` status immediately, before billing or checkout.

### Phase 3 Verification: Downstream Settlement
* Complete a payment transaction for ₹1,200 (Cash) in the POS.
* **Success Criteria**:
  * Cashier shift balance in Finance increases by ₹1,200.
  * Ingredient levels in Inventory decrease based on recipes.
  * Linked customer visits increment and total spend increases by ₹1,200.
  * Table status transitions to `cleaning` on the floor map.

### Phase 4 Verification: Purchase Receipts
* Record a Goods Receipt note (GRN) for 100kg Ponni Rice in Purchasing.
* Open the Inventory page.
* **Success Criteria**: Ponni Rice current stock increases by exactly 100kg.

### Phase 5 Verification: Live Audits & reports
* Reconcile sales in the Finance module and download the Daily Sales report.
* **Success Criteria**: Figures reflect the total POS checkouts completed during the active shift, with no hardcoded placeholders.
