# DineFlow Restaurant OS: Functional Integration & Business Workflow Audit

This document presents a comprehensive technical and product integration audit of the DineFlow Restaurant Operating System codebase. The objective of this audit is to evaluate if DineFlow is a fully integrated, functioning restaurant platform or a collection of visually connected mock screens.

---

## 1. Executive Summary

An exhaustive review of the DineFlow codebase reveals that while the **UI/UX architecture is premium, responsive, and aesthetically stunning**, the system's underlying functional integration is highly fragmented. 

Currently, the application behaves more like a **federated collection of independent local mock pages** than a unified business workflow platform. 

### Key Audit Findings:
1. **Broken POS-to-Kitchen (KDS) Pipeline**: When a cashier generates a Kitchen Order Ticket (KOT) in the POS, it appends to a mock dashboard list but is **never** sent to the actual KDS screen. The KDS screen only receives tickets after they have been fully paid and closed in the POS, rendering real-time kitchen tracking impossible.
2. **Duplicated / Mismatched Storage Keys**: The purchasing system and the inventory system operate on completely different `localStorage` keys (`sri_inventory_items` vs. `dineflow_inventory_items`), meaning that recording a Goods Receipt (GRN) has **zero impact** on the displayed stock levels.
3. **Pre-Seeded Mock Analytics & Reports**: The Analytics, Finance, and Reports modules do not query live POS transactions. The expected cashier closing data, sales reconciliation metrics, department payroll ledger, and downloadable report PDFs are **entirely hardcoded** in the UI.
4. **Isolated CRM & Staff Stores**: Finalizing checkouts does not log loyalty points, visits, or average spends in the CRM store, nor does staff clock-in/leave management impact shift registers or payroll expenses.

DineFlow is currently a **highly polished frontend prototype with disconnected mock layers**. Section 12 details the step-by-step implementation order required to bind these modules together into a true Restaurant Operating System.

---

## 2. Complete Module Inventory

Below is an audit inventory of all existing modules, pages, state stores, and backend persistence layers in DineFlow.

| Module | Page / Route | UI Status | Data Source | State Management | API / Backend Connection | Persistence | Cross-Module Dependencies | Current Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Auth** | [LoginPage](file:///d:/Scripters%20Zone/Hotel_V2/src/features/authentication/pages/LoginPage.tsx) | Complete | Mock API | [authStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/authentication/store/authStore.ts) | Simulated delay API | `localStorage` | Restricts access via router guards | **Functional** (Simulated) |
| **Dashboard** | [DashboardHomePage](file:///d:/Scripters%20Zone/Hotel_V2/src/features/dashboard/pages/DashboardHomePage.tsx) | Complete | Mock DB | Direct imports | None | `localStorage` | Reads kitchen queues & KPI summaries | **Semi-Functional** (Updates on POS checkout) |
| **Setup** | [RestaurantSetupPage](file:///d:/Scripters%20Zone/Hotel_V2/src/features/restaurant/pages/RestaurantSetupPage.tsx) | Complete | Static Seeds | [restaurantStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/restaurant/store/restaurantStore.ts) | None | `localStorage` | Drives POS tax rules, floors, tables, and printers | **Functional** (Local CRUD) |
| **POS** | [POSPage](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/pages/POSPage.tsx) | Complete | Menu & Table Stores | [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts) | None | `localStorage` | Updates Table statuses, writes to dashboard KPI | **Partially Functional** (KOT flow broken) |
| **Menu** | [MenuManagementPage](file:///d:/Scripters%20Zone/Hotel_V2/src/features/menu/pages/MenuManagementPage.tsx) | Complete | Static Seeds | [menuStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/menu/store/menuStore.ts) | None | `localStorage` | Loaded by POS item catalog | **Functional** (Local CRUD) |
| **Kitchen (KDS)** | [KitchenKDSPage](file:///d:/Scripters%20Zone/Hotel_V2/src/features/kitchen/pages/KitchenKDSPage.tsx) | Complete | POS orders | [kitchenStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/kitchen/store/kitchenStore.ts) | None | `localStorage` | Loaded from `dineflow_recent_orders` | **Broken** (KOTs only load post-payment) |
| **Tables** | [TableManagementPage](file:///d:/Scripters%20Zone/Hotel_V2/src/features/table/pages/TableManagementPage.tsx) | Complete | Setup Store tables | [tableStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/table/store/tableStore.ts) | None | `localStorage` (via Setup) | Feeds table occupancy and statuses to POS | **UI ONLY** (Drags unsaved; Merges/splits mock) |
| **Reservation** | [ReservationManagementPage](file:///d:/Scripters%20Zone/Hotel_V2/src/features/reservation/pages/ReservationManagementPage.tsx) | Complete | Static Seeds | [reservationStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/reservation/store/reservationStore.ts) | None | `localStorage` | Triggers seated / confirmed status in Table Store | **Functional** (Local CRUD) |
| **Inventory** | [InventoryManagementPage](file:///d:/Scripters%20Zone/Hotel_V2/src/features/inventory/pages/InventoryManagementPage.tsx) | Complete | Static Seeds | [inventoryStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/inventory/store/inventoryStore.ts) | None | `localStorage` | Mismatched target for Purchasing receipts | **Partially Functional** (Manual entries work) |
| **Purchasing** | [PurchasingManagementPage](file:///d:/Scripters%20Zone/Hotel_V2/src/features/purchasing/pages/PurchasingManagementPage.tsx) | Complete | Static Seeds | [purchasingStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/purchasing/store/purchasingStore.ts) | None | `localStorage` | Supplier invoices written to Finance ledger | **Broken** (Fails to update correct stock levels) |
| **Staff** | [StaffManagementPage](file:///d:/Scripters%20Zone/Hotel_V2/src/features/staff/pages/StaffManagementPage.tsx) | Complete | Static Seeds | [staffStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/staff/store/staffStore.ts) | None | `localStorage` | None | **Functional** (Local CRUD) |
| **Finance** | [FinanceManagementPage](file:///d:/Scripters%20Zone/Hotel_V2/src/features/finance/pages/FinanceManagementPage.tsx) | Complete | Static Seeds | [financeStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/finance/store/financeStore.ts) | None | `localStorage` | Receives supplier dues from Purchasing | **UI ONLY** (Reconciliations & payroll are mock) |
| **CRM** | [CRMManagementPage](file:///d:/Scripters%20Zone/Hotel_V2/src/features/crm/pages/CRMManagementPage.tsx) | Complete | Static Seeds | [crmStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/crm/store/crmStore.ts) | None | `localStorage` | None | **UI ONLY** (Disconnected from POS checkouts) |
| **Analytics** | [AnalyticsPage](file:///d:/Scripters%20Zone/Hotel_V2/src/features/analytics/pages/AnalyticsPage.tsx) | Complete | Static Seeds | [analyticsStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/analytics/store/analyticsStore.ts) | None | `localStorage` | Simulated interval increment | **UI ONLY** (Static dashboards, pre-baked charts) |
| **Reports** | [ReportsManagementPage](file:///d:/Scripters%20Zone/Hotel_V2/src/features/reports/pages/ReportsManagementPage.tsx) | Complete | Static Seeds | [reportsStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/reports/store/reportsStore.ts) | None | `localStorage` | None | **UI ONLY** (Hardcoded printable text & mock triggers) |
| **Admin** | [AdminManagementPage](file:///d:/Scripters%20Zone/Hotel_V2/src/features/admin/pages/AdminManagementPage.tsx) | Complete | Static Seeds | [adminStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/admin/store/adminStore.ts) | None | `localStorage` | None | **Functional** (Local CRUD) |

---

## 3. UI-Only Features

The following functionalities are present in the interface but operate on hardcoded logic, mock triggers, or isolated states without updating underlying data models:

1. **Split Bill Dialog**:
   * *Location*: POS Page &rarr; [SplitBillDialog.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/components/SplitBillDialog.tsx)
   * *Issue*: `UI ONLY`. The visual panel splits items or cover sizes. However, clicking "Finalize Split Bill" does not execute split payment transactions or generate separate invoices in the store.
2. **Sales Reconciliation**:
   * *Location*: Finance &rarr; [SalesReconciliation.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/finance/components/SalesReconciliation.tsx)
   * *Issue*: `UI ONLY`. The expected totals for Cash, UPI, and Card are hardcoded as static variables (e.g., ₹42,000 Cash, ₹56,000 UPI) instead of aggregating actual closed invoices from the POS store.
3. **Payroll Ledger**:
   * *Location*: Finance &rarr; [PayrollLedger.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/finance/components/PayrollLedger.tsx)
   * *Issue*: `UI ONLY`. It maps a hardcoded array of department budgets (`Kitchen Unit`, `Service Waiters`) rather than retrieving actual employee records and salary distributions from the Workforce store.
4. **Table Draggable Grid Layout**:
   * *Location*: Table Management &rarr; [FloorPlanLayout.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/table/components/FloorPlanLayout.tsx)
   * *Issue*: `UI ONLY`. While you can toggle Edit Mode and drag tables, the new coordinates `x` and `y` are **never saved** to local storage, resetting to default positions on page refresh.
5. **Seating History Log**:
   * *Location*: Table Management &rarr; [TableDetailsDrawer.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/table/components/TableDetailsDrawer.tsx)
   * *Issue*: `UI ONLY`. The historical visits list is served from a static array inside the store method `getSeatingHistory()` instead of querying finalized bookings or past transactions.
6. **Active Table Seating Bill Preview**:
   * *Location*: Table Management &rarr; [TableDetailsDrawer.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/table/components/TableDetailsDrawer.tsx)
   * *Issue*: `UI ONLY`. When clicking an occupied table, the active order items (`2 × Masala Dosa, 1 × Filter Coffee`) and bill totals (`table.capacity * 220`) are hardcoded string templates.
7. **Business Reports & Document Exports**:
   * *Location*: Reports &rarr; [ReportViewer.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/reports/components/ReportViewer.tsx)
   * *Issue*: `UI ONLY`. The printable receipt box displays mock text, and downloading PDF, Excel, or CSV files runs a mock timeout toast and logs a static entry in the export history list.
8. **E-Store Backup / Restore**:
   * *Location*: Admin &rarr; [BackupRestore.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/admin/components/BackupRestore.tsx)
   * *Issue*: `UI ONLY`. Backup triggers only add a log entry to the audit trail; no serialization of localStorage values is performed.

---

## 4. Data Sources

DineFlow uses a client-only architecture, persisting mock databases in the browser's `localStorage`. The specific schemas and keys used across stores are:

* **Session & Credentials**:
  * Store: [authStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/authentication/store/authStore.ts)
  * Keys: `dineflow_session_token`, `dineflow_session_user`
* **POS Transactions**:
  * Store: [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts)
  * Keys: `dineflow_recent_orders` (Billed sales), `dineflow_table_carts` (Active table orders drafts), `dineflow_held_carts` (Parked bills)
* **KDS cooking Queue**:
  * Store: [kitchenStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/kitchen/store/kitchenStore.ts)
  * Keys: `dineflow_kitchen_orders`, `dineflow_kitchen_timeline`
* **Restaurant Floor Configurations**:
  * Store: [restaurantStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/restaurant/store/restaurantStore.ts)
  * Key: `dineflow_restaurant_config` (Active table layout, branch metadata, taxes, business hours)
* **Reservations Ledger**:
  * Store: [reservationStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/reservation/store/reservationStore.ts)
  * Keys: `dineflow_reservations`, `dineflow_waitlist`
* **Raw Material Inventory**:
  * Store: [inventoryStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/inventory/store/inventoryStore.ts)
  * Key: `dineflow_inventory_items` (Stock units on hand)
* **Procurement Logs**:
  * Store: [purchasingStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/purchasing/store/purchasingStore.ts)
  * Keys: `sri_purchasing_requests`, `sri_purchasing_orders`, `sri_purchasing_grns`, `sri_purchasing_suppliers`
* **Accounts Ledger**:
  * Store: [financeStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/finance/store/financeStore.ts)
  * Keys: `sri_finance_expenses`, `sri_finance_invoices`, `sri_finance_drawers`

---

## 5. Single Source of Truth

The duplication of identical business records across separate stores creates sync discrepancies. The table below lists the duplicated records and identifies the correct source of truth:

| Business Data Point | Current Duplications | Correct Source of Truth |
| :--- | :--- | :--- |
| **Menu Items & Pricing** | Duplicated in [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts) seeds, [menuStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/menu/store/menuStore.ts), and [menu.data.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/services/menu.data.ts) | [menuStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/menu/store/menuStore.ts) |
| **Table Status** | Managed in [restaurantStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/restaurant/store/restaurantStore.ts) and overridden/manipulated in [tableStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/table/store/tableStore.ts) | [restaurantStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/restaurant/store/restaurantStore.ts) |
| **Billed Invoices** | Seeded statically in [dashboard.data.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/services/mock/dashboard.data.ts) and written dynamically to [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts) | [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts) (`dineflow_recent_orders`) |
| **Active KOT Items** | Duplicated in `dashboardDataService.kitchenQueue` and KDS [kitchenStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/kitchen/store/kitchenStore.ts) | [kitchenStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/kitchen/store/kitchenStore.ts) |
| **Ingredient Inventory Quantity** | Seeded separately in [dashboard.data.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/services/mock/dashboard.data.ts) and [inventoryStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/inventory/store/inventoryStore.ts) | [inventoryStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/inventory/store/inventoryStore.ts) |
| **Supplier Balances** | Seeded in [purchasingStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/purchasing/store/purchasingStore.ts) and duplicated in [inventoryStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/inventory/store/inventoryStore.ts) | [purchasingStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/purchasing/store/purchasingStore.ts) |
| **Employee Roster** | Hardcoded inside [kitchenStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/kitchen/store/kitchenStore.ts) (Chefs list) and seeded in [staffStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/staff/store/staffStore.ts) | [staffStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/staff/store/staffStore.ts) |

---

## 6. Cross-Module Dependency Map

This map describes how transactional inputs should flow across the system and highlights where the integration chains currently break.

```mermaid
graph TD
    %% Define Modules
    POS[POS Checkout]
    KIT[Kitchen KDS]
    INV[Inventory Store]
    TAB[Floor Plan Setup]
    CRM[CRM Store]
    FIN[Finance Store]
    ANA[Analytics Store]
    REP[Reports Engine]
    PUR[Purchasing Store]
    STF[Staff Store]
    
    %% Defined Flows
    POS -->|1. Place KOT| KIT
    POS -->|2. Settle payment| FIN
    POS -->|3. Deduct ingredients| INV
    POS -->|4. Toggle state occupied/vacant| TAB
    POS -->|5. Record visits/points| CRM
    POS -->|6. Log sales| ANA
    
    FIN -->|7. Update cash book| REP
    INV -->|8. Low stock alert| PUR
    PUR -->|9. Goods Receipt GRN| INV
    PUR -->|10. Supplier invoice bills| FIN
    STF -->|11. Shift attendance logs| FIN
    
    %% Style links that break
    linkStyle 0 stroke:#ef4444,stroke-width:2.5px;
    linkStyle 1 stroke:#ef4444,stroke-width:2.5px;
    linkStyle 2 stroke:#ef4444,stroke-width:2.5px;
    linkStyle 4 stroke:#ef4444,stroke-width:2.5px;
    linkStyle 5 stroke:#ef4444,stroke-width:2.5px;
    linkStyle 6 stroke:#ef4444,stroke-width:2.5px;
    linkStyle 7 stroke:#ef4444,stroke-width:2.5px;
    linkStyle 8 stroke:#ef4444,stroke-width:2.5px;
    linkStyle 9 stroke:#ef4444,stroke-width:2.5px;
    linkStyle 10 stroke:#ef4444,stroke-width:2.5px;
```

### Dependency Failure Points:
* **Link 0 (POS &rarr; Kitchen KDS)**: **BROKEN**. POS KOT placement does not append tickets to `dineflow_kitchen_orders`. The KDS only loads tickets after full payment checkout.
* **Link 1 (POS &rarr; Finance)**: **BROKEN**. Payments are processed in the POS, but they do not increase the actual cash/UPI ledger or expected closing balances in `sri_finance_drawers`.
* **Link 2 (POS &rarr; Inventory)**: **BROKEN**. POS calls `deductIngredientsForOrder` but uses the wrong store references/keys, resulting in no change to the visible inventory levels.
* **Link 4 (POS &rarr; CRM)**: **BROKEN**. Customer selector is visual only; visits, avg spend, and loyalty points are never updated in the CRM store upon transaction settlement.
* **Link 5 (POS &rarr; Analytics)**: **BROKEN**. Checkout triggers a mock update that increments values randomly, but it does not map actual sales by category, hour, or dish performance.
* **Link 9 (Purchasing &rarr; Inventory)**: **BROKEN**. Key mismatch (`sri_inventory_items` vs. `dineflow_inventory_items`) prevents Goods Receipts from increasing stock levels.

---

## 7. Business Workflow Map

The following diagrams illustrate the expected sequence of operations for key restaurant flows compared to their current implementation status.

### Workflow A: Dine-in Customer Journey
```mermaid
sequenceDiagram
    autonumber
    actor C as Customer
    actor S as Steward/Cashier
    participant POS as POS Panel
    participant TAB as Table Map
    participant KIT as KDS Screen
    participant INV as Inventory Store

    Note over C, TAB: 1. Table Reservation & Seating
    C->>S: Arrives with reservation
    S->>TAB: Seats guest (Table 6 status changes to occupied)
    Note over S, POS: 2. Ordering & KOT Dispatch
    S->>POS: Opens Table 6 cart, selects 2 Masala Dosas
    S->>POS: Clicks 'Place KOT'
    POS--xKIT: Dispatch KOT ticket (PENDING STATUS) - BROKEN (Does not appear)
    Note over S, POS: 3. Billing & Payment Settlement
    S->>POS: Previews invoice, clicks 'Settle UPI'
    POS->>TAB: Table status changes to Available/Cleaning
    POS--xINV: Deducts 400g Rice Batter & 30g Ghee - BROKEN (Key Mismatch)
    POS->>KIT: Removes table ticket from cooking queue
```

### Workflow B: Procurement & Goods Receipt (GRN)
```mermaid
sequenceDiagram
    autonumber
    actor M as Manager
    actor V as Supplier
    participant PUR as Purchasing Store
    participant INV as Inventory Store
    participant FIN as Finance Store

    M->>PUR: Creates PO-302 for 80kg Tomatoes (ABC Farms)
    V->>M: Delivers 77kg Tomatoes (3kg rejected)
    M->>PUR: Submits Goods Receipt (GRN)
    PUR--xINV: Increments Tomato stock by 77kg - BROKEN (Key Mismatch)
    PUR->>FIN: Logs INV-401 for ₹2,400 under supplier dues (Unpaid status)
    M->>FIN: Approves payment via Cash Drawer payout
    FIN->>FIN: Decrements Cash Drawer balance, marks invoice Paid
```

---

## 8. Real Restaurant Scenario Results

Each scenario was evaluated by tracing inputs through the codebase. The results highlight functional gaps across modules.

### Scenario 1: Walk-In Customer
* **Starting State**: Table 2 is `available`.
* **Action**: POS cashier selects "takeaway", adds a "French Fries" and a "Filter Coffee" to the cart, and settles payment via cash.
* **Expected Result**: 
  1. Cart clears.
  2. Transaction is recorded in recent orders.
  3. Inventory decreases by 1.8g coffee powder and 150ml milk.
  4. Cash drawer expected balance increases by the bill total.
* **Actual Implementation**: Cart clears, and the invoice is saved to `dineflow_recent_orders`.
* **Missing Logic**: The cash transaction does not update the active cash drawer shift expected closing total in the Finance store. Inventory ingredients are deducted using a mismatched storage key, so stock levels remain unchanged.
* **Affected Modules**: `POS`, `Inventory`, `Finance`.

### Scenario 2: Reservation Customer
* **Starting State**: Table 6 is `available`. Customer "Lakshmi Family" has a confirmed reservation.
* **Action**: Steward clicks "Start Dine-In Seating" for the reservation.
* **Expected Result**: Reservation status changes to `seated`. Table 6 status changes to `occupied` on the floor plan. POS page pre-loads customer metadata when Table 6 is selected.
* **Actual Implementation**: Table 6 status successfully transitions to occupied.
* **Missing Logic**: Selecting Table 6 on the POS screen loads a generic cart named "Existing Table Guest" instead of the customer's name ("Lakshmi Family") and phone number.
* **Affected Modules**: `Reservation`, `Tables`, `POS`.

### Scenario 3: Multiple Customers Using the Same Table Throughout the Day
* **Starting State**: Table 6 is `available`.
* **Action**: Three successive checkouts are completed on Table 6 (Order 1: ₹620, Order 2: ₹340, Order 3: ₹1,240).
* **Expected Result**: 
  1. Three separate orders are saved.
  2. Table 6 clears after each transaction.
  3. Seating history logs three sessions.
  4. Cashier reconciliation shows ₹2,200 total sales.
* **Actual Implementation**: Invoices are correctly saved to `dineflow_recent_orders`, and the table returns to available after each payment.
* **Missing Logic**: The table details history log remains hardcoded and does not display these actual orders. The reconciliation page displays static data and does not aggregate these orders.
* **Affected Modules**: `POS`, `Tables`, `Finance`.

### Scenario 4: Add Items after KOT
* **Starting State**: Table 6 is `occupied` with an active cart containing 2 Masala Dosas (KOT already placed).
* **Action**: Cashier adds 1 Filter Coffee to the Table 6 cart and clicks "Place KOT".
* **Expected Result**: Only the new item (Filter Coffee) is sent to the KDS, while the cart retains all 3 items (2 Masala Dosas, 1 Filter Coffee) as "KOT Placed".
* **Actual Implementation**: The cart correctly distinguishes new items from sent items and appends the Filter Coffee to the mock kitchen queue.
* **Missing Logic**: If you switch tables in the POS, the cart draft is saved. However, reloading an occupied table from the store recreates the cart items with a hardcoded price of ₹100 instead of their actual menu prices.
* **Affected Modules**: `POS`.

### Scenario 5: Cancel Item
* **Starting State**: Cart has 2 Masala Dosas (KOT Placed) and 1 Filter Coffee (New).
* **Action**: Cashier removes 1 Masala Dosa from the cart.
* **Expected Result**: The item is removed from the cart, and a KDS ticket is sent to alert the kitchen of the cancellation.
* **Actual Implementation**: The item is removed from the local cart state.
* **Missing Logic**: No cancellation alert is sent to the KDS. The kitchen staff continue preparing the cancelled item.
* **Affected Modules**: `POS`, `Kitchen`.

### Scenario 6: Cancel Order
* **Starting State**: Table 6 is `occupied` with 4 items in the cart.
* **Action**: Cashier clicks "Clear Cart" in the POS.
* **Expected Result**: The cart is cleared, Table 6 transitions to `available`, and the kitchen is notified to cancel all active tickets for Table 6.
* **Actual Implementation**: Cart items are cleared, and the table draft is deleted from local storage.
* **Missing Logic**: The table status in `useRestaurantStore` remains `occupied`. No cancellation alerts are sent to the KDS.
* **Affected Modules**: `POS`, `Tables`, `Kitchen`.

### Scenario 7: Table Transfer
* **Starting State**: Table 2 is `occupied` (Karthik Raja, ₹440 bill). Table 4 is `available`.
* **Action**: Steward opens Table 2 details and transfers the session to Table 4.
* **Expected Result**: Guest metadata, active orders, and bills are transferred to Table 4. Table 2 status changes to `cleaning`, and Table 4 status changes to `occupied`.
* **Actual Implementation**: Table 2 transitions to cleaning, Table 4 transitions to occupied, and the guest metadata is updated.
* **Missing Logic**: The active cart draft in `dineflow_table_carts` is **not** transferred to Table 4. When the cashier opens Table 4 in the POS, the cart is empty, and the bill draft remains associated with Table 2.
* **Affected Modules**: `Tables`, `POS`.

### Scenario 8: Table Merge
* **Starting State**: Table 1 (Capacity: 2) and Table 2 (Capacity: 4) are `available`.
* **Action**: Steward merges Table 2 into Table 1.
* **Expected Result**: Table 1 capacity increases to 6, Table 2 status becomes `inactive`, and orders from both tables are combined into a single joint bill.
* **Actual Implementation**: Table 1 capacity increases, and Table 2 transitions to `inactive`.
* **Missing Logic**: The POS does not support joint bills for merged tables. Selecting Table 1 in the POS loads only its draft, and there is no workflow to combine drafts.
* **Affected Modules**: `Tables`, `POS`.

### Scenario 9: Split Payment
* **Starting State**: Active checkout with a bill of ₹1,200.
* **Action**: Cashier selects "Split Bill" and chooses to split by items.
* **Expected Result**: Separate invoices are generated for each portion of the split, and payments are settled independently.
* **Actual Implementation**: Clicking "Split Bill" opens a dialog with visual controls.
* **Missing Logic**: Clicking "Finalize Split Bill" does not execute split payment transactions or generate separate invoices.
* **Affected Modules**: `POS`.

### Scenario 10: Cash Payment
* **Starting State**: Cart checkout for ₹800.
* **Action**: Cashier selects Cash, enters ₹1,000, and completes the checkout.
* **Expected Result**: Invoice is completed, change is calculated (₹200), and the active cash drawer shift's cash total increases by ₹800.
* **Actual Implementation**: Invoice is completed, and change is calculated.
* **Missing Logic**: The transaction does not update the active cash drawer shift in the Finance store.
* **Affected Modules**: `POS`, `Finance`.

### Scenario 11: UPI Payment
* **Starting State**: Cart checkout.
* **Action**: Cashier selects UPI, displays QR code, and completes the payment.
* **Expected Result**: Payment verifies, invoice completes, and UPI billing ledger updates.
* **Actual Implementation**: UPI gateway modal is displayed, and the checkout completes.
* **Missing Logic**: The payment is marked completed without validating or logging the transaction details in the finance ledger.
* **Affected Modules**: `POS`, `Finance`.

### Scenario 12: Card Payment
* **Starting State**: Cart checkout.
* **Action**: Cashier selects Card and completes the checkout.
* **Expected Result**: Terminal confirms card swipe, and card ledger updates.
* **Actual Implementation**: Card terminal animation is displayed, and the cashier clicks "confirm success" to bill the order.
* **Missing Logic**: The card receipt amount is not logged in the finance ledger.
* **Affected Modules**: `POS`, `Finance`.

### Scenario 13: Failed Payment
* **Starting State**: Cart checkout.
* **Action**: Payment transaction fails.
* **Expected Result**: Checkout stops, cart remains intact, and the cashier is prompted to retry.
* **Actual Implementation**: Checkout dialogs assume all payments succeed.
* **Missing Logic**: The system lacks error states or retries for failed payments.
* **Affected Modules**: `POS`.

### Scenario 14: Refund
* **Starting State**: Completed order INV-10025.
* **Action**: Cashier selects order and clicks "Refund".
* **Expected Result**: Invoice is marked as refunded, a negative sales entry is logged in the finance ledger, and ingredients are returned to stock.
* **Actual Implementation**: The system does not support refunds.
* **Missing Logic**: Refund workflows are missing from both the POS and Finance screens.
* **Affected Modules**: `POS`, `Finance`, `Inventory`.

### Scenario 15: Out-Of-Stock Item
* **Starting State**: Drumsticks stock is 0 in the Inventory store.
* **Action**: Cashier selects "Mini Meals" (which requires 1 Drumstick) in the POS.
* **Expected Result**: The item is marked "Out of Stock" in the POS menu and cannot be added to the cart.
* **Actual Implementation**: POS menu items do not check stock levels, allowing cashiers to sell out-of-stock items.
* **Missing Logic**: POS menu items lack integration with the inventory levels in `inventoryStore.ts`.
* **Affected Modules**: `POS`, `Inventory`, `Menu`.

### Scenario 16: Purchase Received (GRN)
* **Starting State**: Purchase Order PO-302 for 80kg Tomatoes is approved.
* **Action**: Manager logs a Goods Receipt (GRN) for 77kg Tomatoes.
* **Expected Result**: Tomato stock increases by 77kg in the Inventory store, and an unpaid invoice is created in the Finance store.
* **Actual Implementation**: GRN is recorded, and an invoice is added to the Finance store.
* **Missing Logic**: The inventory stock is not updated because the purchasing store writes to a mismatched key (`sri_inventory_items` instead of `dineflow_inventory_items`).
* **Affected Modules**: `Purchasing`, `Inventory`, `Finance`.

### Scenario 17: Inventory Adjustment
* **Starting State**: Tomato stock is 12kg.
* **Action**: Manager logs a physical audit count of 9kg.
* **Expected Result**: Stock is adjusted to 9kg, the variance (-3kg) is logged in the timeline, and the loss is recorded in the Finance ledger.
* **Actual Implementation**: Stock is adjusted, and the variance is logged.
* **Missing Logic**: The shrinkage cost is not logged as an expense in the Finance store.
* **Affected Modules**: `Inventory`, `Finance`.

### Scenario 18: End-of-Day Cashier Closing
* **Starting State**: Cashier shift is open with active POS sales.
* **Action**: Cashier closes the shift drawer.
* **Expected Result**: System calculates expected totals from POS sales, cashier inputs actual cash, and the system records any variance.
* **Actual Implementation**: Opening and closing shift states are logged.
* **Missing Logic**: Expected shift totals are hardcoded instead of pulling live checkout data from the POS store.
* **Affected Modules**: `Finance`, `POS`.

### Scenario 19: Daily Sales Reconciliation
* **Starting State**: Closed shifts exist.
* **Action**: Manager reconciles daily sales.
* **Expected Result**: System compares POS sales, cashier drawer inputs, and payment gateway receipts.
* **Actual Implementation**: The reconciliation table displays hardcoded figures that are disconnected from POS transactions.
* **Missing Logic**: The reconciliation screen does not query actual orders from `dineflow_recent_orders`.
* **Affected Modules**: `Finance`, `POS`.

### Scenario 20: Customer Visit History
* **Starting State**: Customer Rajesh Kumar has 28 visits.
* **Action**: Rajesh Kumar completes a ₹1,200 order.
* **Expected Result**: Visits update to 29, average spend recalculates, and loyalty points increase.
* **Actual Implementation**: POS checkout completes, but the customer database remains unchanged.
* **Missing Logic**: POS checkout is not integrated with the CRM store.
* **Affected Modules**: `POS`, `CRM`.

---

## 9. Broken Data Flows

Here is a summary of the key broken data flows identified during the audit:

### 1. KOT to Kitchen KDS
* **Source**: `placeKOT` in [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts#L318)
* **Destination**: `loadTicketsFromPOS` in [kitchenStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/kitchen/store/kitchenStore.ts#L63)
* **Status**: **BROKEN**
* **Description**: `placeKOT` updates the mock dashboard queue but does not add the order to `dineflow_recent_orders`. Because `kitchenStore` loads tickets from `dineflow_recent_orders`, new KOTs do not appear on the KDS screen until payment is completed.

### 2. Purchase Goods Receipt to Inventory Stock
* **Source**: `receiveGoods` in [purchasingStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/purchasing/store/purchasingStore.ts#L212)
* **Destination**: `items` in [inventoryStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/inventory/store/inventoryStore.ts#L15)
* **Status**: **BROKEN**
* **Description**: The purchasing store updates stock using the key `sri_inventory_items`, while the inventory store reads from `dineflow_inventory_items`. As a result, receiving goods does not update inventory levels.

### 3. POS Billing to Finance shift Drawer
* **Source**: `completePayment` in [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts#L433)
* **Destination**: `drawerShifts` in [financeStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/finance/store/financeStore.ts#L42)
* **Status**: **BROKEN**
* **Description**: Finalizing a bill in the POS does not update the active cash drawer shift's cash/UPI/card totals in the Finance store.

### 4. Table Transfer to POS Cart Drafts
* **Source**: `transferTable` in [tableStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/table/store/tableStore.ts#L99)
* **Destination**: `setSelectedTableId` in [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts#L154)
* **Status**: **BROKEN**
* **Description**: Transferring a table updates its status on the floor plan but does not move the active cart draft in `dineflow_table_carts` to the new table.

---

## 10. Missing Business Logic

1. **POS Menu Stock Checks**: POS lacks checkouts checks against live inventory quantities (`inventoryStore`).
2. **KOT Cancellation Handlers**: Removing items from the POS cart does not send cancellation alerts to KDS.
3. **Refund System**: POS and Finance stores do not support refunds, item returns, or voided transactions.
4. **CRM Loyalty Updates**: Sales totals and payment verification do not trigger updates to loyalty points or customer profiles in the CRM store.
5. **Real-time Seating History**: Table logs inside the Floor Plan view are hardcoded instead of pulling from actual seated bookings.
6. **Dynamic Financial Reports**: Finance ledgers, P&L reports, and tax calculations use static mock data rather than live order logs.

---

## 11. Critical Issues

Below is a list of critical issues categorized by severity:

| Source Module | Transaction | Dependent Modules | Expected Update | Current Status | Severity |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **POS** | Place KOT | Kitchen KDS | New ticket appears on KDS screen for food prep. | **Broken**. KOTs do not appear on the KDS screen until payment is completed. | **CRITICAL** |
| **Purchasing** | Goods Receipt (GRN) | Inventory | Received quantities are added to inventory stock. | **Broken**. Key mismatch prevents stock levels from updating. | **CRITICAL** |
| **POS** | Settle Invoice | Finance Drawer Shift | Expected cash/UPI/card totals increase by order amount. | **Broken**. Expected totals are static values. | **HIGH** |
| **Tables** | Table Transfer | POS Cart | Active cart draft is transferred to the new table. | **Broken**. Cart items remain associated with the source table. | **HIGH** |
| **POS** | Settle Invoice | CRM Customer Profile | Customer visit count, spend, and points are updated. | **Broken**. POS and CRM stores are disconnected. | **HIGH** |
| **POS** | Display POS Menu | Inventory | Gray out or disable items when stock is 0. | **Broken**. POS allows selling out-of-stock items. | **MEDIUM** |
| **Tables** | Table Merge | POS Cart | Cart drafts from merged tables are combined. | **Broken**. POS does not support joint bills for merged tables. | **MEDIUM** |
| **POS** | Settle Order | Inventory | Stock levels decrease based on recipe consumption. | **Broken**. Key mismatch prevents stock levels from updating. | **MEDIUM** |

---

## 12. Recommended Implementation Order

To address these integration gaps, we recommend implementing fixes in the following order:

### Phase 1: Core Kitchen & Inventory Pipes (High Priority)
1. **Fix POS-to-Kitchen Pipe**:
   * Modify [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts) and [kitchenStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/kitchen/store/kitchenStore.ts) to share a single source of truth for active cooking tickets. Ensure KOTs generated in the POS appear immediately on the KDS page as `pending` before checkout.
2. **Standardize Inventory Storage Key**:
   * Align the inventory key across [purchasingStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/purchasing/store/purchasingStore.ts) and [inventoryStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/inventory/store/inventoryStore.ts) using the key `dineflow_inventory_items`.
3. **Fix POS Stock Deductions**:
   * Ensure POS payments trigger recipe deductions in `dineflow_inventory_items`.

### Phase 2: Active Seating & Cart Sync
4. **Fix Table Transfer Drafts**:
   * Update [tableStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/table/store/tableStore.ts#L99) to transfer active cart entries in `dineflow_table_carts` when a table is moved.
5. **Fix Recovered Cart Price Calculation**:
   * Update [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts#L185) to query the menu store for actual item prices when reloading occupied table drafts, instead of using the hardcoded ₹100 mock value.

### Phase 3: Financial & CRM Ledger Integration
6. **Connect POS Checkouts to Finance Drawer**:
   * Update POS checkout to increment the cash/UPI/card balances of the active shift in [financeStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/finance/store/financeStore.ts).
7. **Verify Dynamic Shift Drawer expected closing**:
   * Update the expected closing calculations in [financeStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/finance/store/financeStore.ts) to compute totals from live POS transactions.
8. **Link POS Checkout to CRM Loyalty Accounts**:
   * Update POS checkout to update points, visits, and average spend for the selected customer in [crmStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/crm/store/crmStore.ts).

### Phase 4: Reports & Analytics Automation
9. **Automate Reports Generator**:
   * Update [ReportViewer.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/reports/components/ReportViewer.tsx) to query order histories, expenses, and tax pools, replacing the static mock report previews.
10. **Link Analytics to Live Transaction Stores**:
    * Update [analyticsStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/analytics/store/analyticsStore.ts) to calculate revenue, hourly trends, and dish performance from actual POS checkout logs.

---

## 13. Definition of Done

To transition DineFlow to a production-ready Restaurant Operating System, the integration must meet the following criteria:

* [ ] **Kitchen Sync**: Active KOTs appear on the KDS screen in real-time, and status changes in the kitchen update the order state.
* [ ] **Inventory Sync**: Goods Receipts increase stock levels, and POS checkouts decrease stock levels based on recipes, using the standardized `dineflow_inventory_items` key.
* [ ] **Table Transfer Sync**: Transferring a table moves both the guest metadata and the active cart draft.
* [ ] **Financial Sync**: Expected shift closing balances are calculated from live POS transactions.
* [ ] **CRM Sync**: POS payments update customer loyalty points, visit histories, and average spends.
* [ ] **Persistence**: All state updates are correctly written to and retrieved from `localStorage` under standardized keys.
