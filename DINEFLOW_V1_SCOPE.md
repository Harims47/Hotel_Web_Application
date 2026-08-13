# DineFlow Restaurant OS: V1 Scope Definition

DineFlow V1 is designed around a single philosophy: **Simple, Workable, and Connected**. The target is to support a single-restaurant or single-hotel dining operation, removing all enterprise-level complexity.

---

## 1. Core Exclusions from V1 Scope

The following features are **explicitly excluded** from the V1 release:
* **POS**: Split billing (by items/covers), online delivery aggregators integrations (Zomato/Swiggy APIs).
* **Tables**: Table transfers, table merging groups, split table partitions, drag-and-drop table coordinate edits.
* **Reservations**: Automatic SMS notifications, VIP alert reminders.
* **Inventory**: AI-driven automatic restocking predictions, expiration date triggers.
* **Purchasing**: Purchase request approval steps (POs are created directly as "Sent" to vendor).
* **Finance**: Multi-outlet corporate ledgers, bank statements auto-sync, advanced P&L statements.
* **CRM**: Loyalty points accumulation, SMS marketing campaigns, loyalty coupons system.
* **Staff**: Payroll calculations, leave request processes.
* **General**: Multi-branch support (system uses Gandhipuram HQ as the single branch).

---

## 2. Module V1 Scopes

### 1. Authentication (Auth)
* **Purpose**: Secure system access and identify the active user (Cashier, Steward, Manager) for transaction auditing.
* **Must-Have Screens**:
  * Login Page ([LoginPage.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/authentication/pages/LoginPage.tsx)).
* **Must-Have Actions**: Login, Logout.
* **Data it Owns**: Active user session details.
* **Data it Consumes**: User account profiles.
* **Basic Workflow**: Enter credentials &rarr; Verify session &rarr; Redirect to dashboard.
* **Module Updates**: User details are stamped on POS orders, cashier shifts, and audit logs.

### 2. Dashboard
* **Purpose**: Active operations dashboard for the shift manager.
* **Must-Have Screens**:
  * Dashboard Home ([DashboardHomePage.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/dashboard/pages/DashboardHomePage.tsx)).
* **Must-Have Actions**: Select active business date.
* **Data it Owns**: Live operations cache.
* **Data it Consumes**: POS invoices ledger, KDS cooking tickets queue.
* **Basic Workflow**: View dashboard page &rarr; Monitor sales today, active cooking orders, and low-stock items.
* **Module Updates**: N/A.

### 3. POS (Point of Sale)
* **Purpose**: Core sales station for taking orders, printing KOTs, and completing payments.
* **Must-Have Screens**:
  * POS grid catalog page ([POSPage.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/pages/POSPage.tsx)).
  * Payment Dialog ([PaymentDialog.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/components/PaymentDialog.tsx)).
  * Modifier Dialog ([ModifierDialog.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/components/ModifierDialog.tsx)).
  * Bill Preview Modal.
* **Must-Have Actions**: Add item, update item quantity, customize modifiers, place KOT, select customer, preview bill, select payment method (Cash/UPI/Card), submit checkout.
* **Data it Owns**: Active cart items, draft cart sessions by table, recent orders invoice list.
* **Data it Consumes**: Menu catalog, active occupied table statuses, taxes/charges, customer profiles list.
* **Basic Workflow**: Select table &rarr; Add items &rarr; Click Place KOT &rarr; Kitchen cooks items &rarr; Request Bill Preview &rarr; Choose Payment method &rarr; Settle checkout &rarr; Table released.
* **Module Updates**:
  * KOT generation appends tickets to KDS (`kitchenStore`).
  * Invoice completions update cashier shift expected balances (`financeStore`).
  * Invoice completions deduct raw materials stock (`inventoryStore`).
  * Invoice completions update guest spends and visit counts (`crmStore`).
  * Invoice completions transition table status to cleaning (`restaurantStore`).
* **Workflows Interdependencies Policy**:
  * KDS ticket status transitions (`pending` &rarr; `preparing` &rarr; `ready` &rarr; `completed`) do **not** block payments or checkouts in the POS. Cashiers can bill the order and close the table session regardless of whether the kitchen has marked items as ready or served.

### 4. Kitchen (KDS)
* **Purpose**: Kitchen displays for staff to prepare and track orders.
* **Must-Have Screens**:
  * KDS columns grid page ([KitchenKDSPage.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/kitchen/pages/KitchenKDSPage.tsx)).
* **Must-Have Actions**: Start preparing ticket, mark ticket ready, mark ticket completed, clear completed tickets.
* **Data it Owns**: Active cooking tickets queue.
* **Data it Consumes**: POS KOT events.
* **Basic Workflow**: Receive KOT ticket &rarr; Click Start Preparing &rarr; Click Ready &rarr; Click Completed.
* **Module Updates**:
  * Completing cooking ticks logs performance indicators on dashboard activity.

### 5. Table Management
* **Purpose**: Manage dining floor occupancy.
* **Must-Have Screens**:
  * Floor plan map page ([TableManagementPage.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/table/pages/TableManagementPage.tsx)).
  * Table details drawer ([TableDetailsDrawer.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/table/components/TableDetailsDrawer.tsx)).
* **Must-Have Actions**: Seat walk-in guest, start dine-in seating (for reservation check-in), mark table cleaning, mark table available.
* **Data it Owns**: Table coordinates, configurations, and statuses.
* **Data it Consumes**: Reservations list.
* **Basic Workflow**:
  ```
  AVAILABLE ──> SEAT GUEST ──> OCCUPIED ──> ORDER ──> PAYMENT ──> CLEANING ──> AVAILABLE
  ```
* **Module Updates**:
  * Seating guest updates table status in POS cart selections; payment completions release table to cleaning.

### 6. Reservations
* **Purpose**: Track and allocate table bookings in advance.
* **Must-Have Screens**:
  * Reservations log list page ([ReservationManagementPage.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/reservation/pages/ReservationManagementPage.tsx)).
* **Must-Have Actions**: Add reservation booking, check in guest (promotes reservation to seated table status), add waitlist guest.
* **Data it Owns**: Reservations ledger, waitlist queues.
* **Data it Consumes**: Table layouts list.
* **Basic Workflow**: Confirm booking &rarr; Guest arrives &rarr; Click Seat Guest &rarr; Table status changes to occupied.
* **Module Updates**:
  * Seating updates table status to occupied in Table Store.

### 7. Inventory
* **Description**: Track ingredient stock levels and log audits/wastage.
* **Must-Have Screens**:
  * Stock ledger list page ([InventoryManagementPage.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/inventory/pages/InventoryManagementPage.tsx)).
  * Waste log entry dialog.
  * Manual adjustments form.
* **Must-Have Actions**: Adjust stock manually, log wastage entry.
* **Data it Owns**: Raw materials database, stock transactions timeline, recipes.
* **Data it Consumes**: POS checkouts recipe details, Purchasing Goods Receipt note (GRN).
* **Basic Workflow**: Reconcile physical count in adjustments &rarr; Log waste for spoiled stock &rarr; Monitor alerts.
* **Module Updates**: N/A.

### 8. Purchasing
* **Purpose**: Process raw material purchase transactions.
* **Must-Have Screens**:
  * Purchase orders table ([PurchasingManagementPage.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/purchasing/pages/PurchasingManagementPage.tsx)).
  * Goods Receipt (GRN) entry form.
* **Must-Have Actions**: Create purchase order, log goods receipt (GRN).
* **Data it Owns**: Purchase orders, goods receipts (GRNs), supplier directory details.
* **Data it Consumes**: Inventory stock items list.
* **Basic Workflow**: Create PO &rarr; Deliver goods &rarr; Log GRN (quantities received vs. damaged).
* **Module Updates**:
  * Logged GRN increases stock levels in `inventoryStore`.
  * Logged GRN creates unpaid invoices in `financeStore`.

### 9. Finance
* **Purpose**: Cashier shift management and expense logging.
* **Must-Have Screens**:
  * Expenses tracker page ([FinanceManagementPage.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/finance/pages/FinanceManagementPage.tsx)).
  * Drawer shifts control panel.
  * Daily sales reconciliation table.
* **Must-Have Actions**: Log expense, pay supplier dues, open drawer shift, close drawer shift.
* **Data it Owns**: Expenses ledger, unpaid supplier invoices, cashier shift drawer logs.
* **Data it Consumes**: POS checkouts sales totals.
* **Basic Workflow**: Open drawer shift &rarr; Log operations expense &rarr; Pay supplier invoice &rarr; Close shift ledger (expected totals are computed from transactions).
* **Closing Calculations Policy**:
  * Cashiers do **not** enter sales figures manually. Expected Cash, Card, and UPI totals are calculated directly from POS payment records. The cashier's role is to input the counted drawer balances for shift closing audits.

### 10. Reports
* **Purpose**: Basic operations auditing for managers.
* **Must-Have Screens**:
  * Daily sales report summary page ([ReportsManagementPage.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/reports/pages/ReportsManagementPage.tsx)).
* **Must-Have Actions**: View report.
* **Data it Owns**: Export histories.
* **Data it Consumes**: POS invoices ledger, finance expenses.
* **Basic Workflow**: Select report category &rarr; Apply date filter &rarr; Render actual sales ledger metrics from POS.
* **Module Updates**: N/A.

### 11. CRM
* **Purpose**: Track customer profiles and transaction history without complex loyalty tiers.
* **Must-Have Screens**:
  * Customer profiles grid ([CRMManagementPage.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/crm/pages/CRMManagementPage.tsx)).
  * Must-Have Actions**: Add customer profile.
* **Data it Owns**: Customer log registry.
* **Data it Consumes**: POS checkouts spends.
* **Basic Workflow**:
  ```
  Customer ──> Basic Profile ──> Order Linked to Customer ──> Visit History Count ──> Total Spend
  ```
* **Module Updates**: Guest profile details can be selected in POS checkout.

### 12. Staff
* **Purpose**: Employee schedule roster.
* **Must-Have Screens**:
  * Employee list directory ([StaffManagementPage.tsx](file:///d:/Scripters%20Zone/Hotel_V2/src/features/staff/pages/StaffManagementPage.tsx)).
* **Must-Have Actions**: Clock in employee, clock out employee.
* **Data it Owns**: Employee details, attendance logs.
* **Data it Consumes**: None.
* **Basic Workflow**: Schedule employee shift &rarr; Employee clocks in.
* **Module Updates**: N/A.
