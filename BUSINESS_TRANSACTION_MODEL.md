# DineFlow Restaurant OS: Business Transaction Model & Core Workflows

This document establishes the official **Business Transaction Model** and **Source of Truth** definitions for DineFlow Restaurant OS. It serves as the architectural blueprint for aligning UI elements with business logic in a single-restaurant/hotel operation.

---

## 1. Business Entity Model

The following 18 entities form the core of the DineFlow operational model:

### 1. Table Session
* **Description**: A table session represents a single, continuous seating period for a dining group at a physical table. It binds guest metadata and captain assignments to active order drafts.
* **Creator**: Hostess / Captain.
* **Creation Trigger**: When a guest is checked in from a reservation or seated as a walk-in.
* **Lifecycle / Statuses**: `created` &rarr; `occupied` (order drafts active) &rarr; `billing` (invoice preview requested) &rarr; `cleaning` (guest vacated, table busser phase) &rarr; `released` (table available).
* **Owner Module**: Tables.
* **Source of Truth**: [restaurantStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/restaurant/store/restaurantStore.ts) (Tables state).
* **Consumers / Modifiers**: POS, Reservations, Kitchen KDS.
* **On Cancellation**: Clears cart draft, sets status to `released`.
* **On Transfer**: Guest details and active cart drafts move to the target table; source table transitions to `cleaning`.
* **On Refund**: N/A (Operates at the invoice level).
* **Immutable Data**: `sessionId`, `tableId`, `seatingStartTime`.
* **Editable Data**: `guestName`, `guestPhone`, `captainName`, `partySize`, `status`.

### 2. Customer / Guest
* **Description**: A guest record capturing personal contact details, membership tier, lifetime value, and marketing channel preferences.
* **Creator**: POS Cashier / Hostess / Reservation Clerk.
* **Creation Trigger**: When a guest makes their first reservation or signs up for loyalty points at checkout.
* **Lifecycle / Statuses**: `active` &rarr; `inactive`.
* **Owner Module**: CRM.
* **Source of Truth**: [crmStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/crm/store/crmStore.ts).
* **Consumers / Modifiers**: POS, Reservations.
* **On Cancellation**: Deactivated or deleted (GDPR compliant).
* **On Transfer**: N/A.
* **On Refund**: Points earned from a refunded transaction are deducted.
* **Immutable Data**: `customerId`, `createdAt`.
* **Editable Data**: `name`, `phone`, `email`, `preferences`, `membershipTier`, `accumulatedPoints`.

### 3. Order
* **Description**: The master order transaction binding cart items, totals, taxes, and service charges to an active table session or takeaway channel.
* **Creator**: POS Cashier / Steward.
* **Creation Trigger**: When the first item is added to the cart in the POS.
* **Lifecycle / Statuses**: `draft` (active cart) &rarr; `kot_placed` &rarr; `billed` &rarr; `completed` (payment verified) &rarr; `cancelled`.
* **Owner Module**: POS.
* **Source of Truth**: [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts).
* **Consumers / Modifiers**: Kitchen KDS, Inventory, Finance, Analytics, Reports.
* **On Cancellation**: active cart drafts are cleared, and any active kitchen tickets (KDS) are cancelled.
* **On Transfer**: Order is rebound to the target table ID.
* **On Refund**: Order status changes to `refunded` (requires manager approval).
* **Immutable Data**: `orderId`, `creationTimestamp`, `orderType`.
* **Editable Data**: `cartItems`, `totals`, `discounts`, `paymentStatus`, `tableId`.

### 4. Order Item
* **Description**: A single line item inside an order, capturing the selected menu item, modifiers/add-ons, quantities, prep times, and cooking instructions.
* **Creator**: POS Cashier / Steward.
* **Creation Trigger**: Added to the active cart in the POS.
* **Lifecycle / Statuses**: `new` (in cart, KOT not placed) &rarr; `kot_placed` &rarr; `preparing` &rarr; `ready` &rarr; `served` &rarr; `cancelled`.
* **Owner Module**: POS.
* **Source of Truth**: [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts).
* **Consumers / Modifiers**: Kitchen KDS, Inventory.
* **On Cancellation**: Item is removed from the cart if KOT is not placed. If KOT is already cooking, cancellation triggers a void alert in the kitchen.
* **On Transfer**: Item moves to a different order/table (under Split or Transfer flows).
* **On Refund**: Price value refunded, recorded in finance ledger, stock inventory updated if item was not wasted.
* **Immutable Data**: `itemId`, `menuItemReferenceId`, `unitPrice`.
* **Editable Data**: `quantity`, `selectedModifiers`, `notes`, `status`.

### 5. KOT (Kitchen Order Ticket)
* **Description**: A dispatch record representing newly added items sent to the kitchen. A single table session can have multiple KOTs as guests place additional orders.
* **Creator**: POS System.
* **Creation Trigger**: Clicking "Place KOT" in the POS cart for items not yet sent to the kitchen.
* **Lifecycle / Statuses**: `dispatched` &rarr; `printed`.
* **Owner Module**: POS.
* **Source of Truth**: [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts) (POS generates KOT numbers).
* **Consumers / Modifiers**: Kitchen Station Printers.
* **On Cancellation**: Dispatches a red void KOT printout to the kitchen.
* **On Transfer**: Dispatches a transfer KOT printout to update kitchen staff.
* **On Refund**: N/A (KOT is prep-only).
* **Immutable Data**: `kotId`, `orderId`, `tableNumber`, `timestamp`, `itemsList`.
* **Editable Data**: None (Must remain immutable for audit purposes).

### 6. KDS Ticket
* **Description**: The digital representation of a KOT on the kitchen display screen, letting cooks track preparation SLAs.
* **Creator**: Kitchen System.
* **Creation Trigger**: Auto-created when a POS KOT is placed.
* **Lifecycle / Statuses**: `pending` &rarr; `preparing` &rarr; `ready` &rarr; `completed` (served) &rarr; `cancelled`.
* **Owner Module**: Kitchen.
* **Source of Truth**: [kitchenStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/kitchen/store/kitchenStore.ts).
* **Consumers / Modifiers**: Live Kitchen Monitor (Dashboard widget), POS.
* **On Cancellation**: Card is marked `cancelled` (highlighted red) and archived.
* **On Transfer**: Card is updated with the target table number.
* **On Refund**: N/A.
* **Immutable Data**: `ticketId`, `kotId`, `creationTime`.
* **Editable Data**: `status`, `assignedChef`, `elapsedSeconds`, `priority`.

### 7. Invoice
* **Description**: The final legal billing document for a transaction, detailing subtotal, discounts, CGST/SGST, service charges, net payable, and payment status.
* **Creator**: POS Cashier.
* **Creation Trigger**: Generated when payment is completed.
* **Lifecycle / Statuses**: `draft` (Bill preview) &rarr; `finalized` (Paid) &rarr; `voided` &rarr; `refunded`.
* **Owner Module**: POS.
* **Source of Truth**: [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts) (`dineflow_recent_orders`).
* **Consumers / Modifiers**: Finance, Analytics, Reports, CRM.
* **On Cancellation**: Status changes to `voided`, reversing revenue logs (requires manager approval).
* **On Transfer**: N/A.
* **On Refund**: Status changes to `refunded`, logging cash outflows.
* **Immutable Data**: `invoiceNumber`, `orderId`, `timestamp`, `subtotal`, `cgst`, `sgst`, `serviceCharge`, `netTotal`, `paymentMethod`.
* **Editable Data**: `status`.

### 8. Payment
* **Description**: The transaction record detailing the payment method used (UPI reference, card terminal ID, or cash details).
* **Creator**: POS Payment Gateways.
* **Creation Trigger**: Created during checkout when cashier confirms payment success.
* **Lifecycle / Statuses**: `initiated` &rarr; `captured` (successful) &rarr; `failed` &rarr; `refunded`.
* **Owner Module**: POS.
* **Source of Truth**: [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts) (`dineflow_recent_orders`).
* **Consumers / Modifiers**: Finance, Cashier Shift Drawer.
* **On Cancellation**: N/A.
* **On Transfer**: N/A.
* **On Refund**: Reversal record created.
* **Immutable Data**: `transactionId`, `invoiceNumber`, `amount`, `paymentMethod`, `status`, `gatewayReferenceNumber`.
* **Editable Data**: None.

### 9. Cashier Shift / Cash Drawer
* **Description**: The operational session of a cashier register, tracking cash balances, receipts, and cashier counted values.
* **Creator**: Cashier / Finance Manager.
* **Creation Trigger**: Created when a cashier opens a shift drawer.
* **Lifecycle / Statuses**: `open` &rarr; `closed` &rarr; `reconciled`.
* **Owner Module**: Finance.
* **Source of Truth**: [financeStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/finance/store/financeStore.ts).
* **Consumers / Modifiers**: POS, Reports.
* **On Cancellation**: N/A.
* **On Transfer**: N/A.
* **On Refund**: Cash payout refunds decrement the drawer cash balance.
* **Immutable Data**: `shiftId`, `cashierName`, `openingTime`, `openingBalance`.
* **Editable Data**: `actualClosingBalance`, `variance`, `closingTime`, `status`.

### 10. Inventory Item
* **Description**: Raw materials tracked in storage (rice, ghee, milk, vegetables).
* **Creator**: Store Keeper.
* **Creation Trigger**: Initialized during system setup or when cataloging new supplier items.
* **Lifecycle / Statuses**: `healthy` &rarr; `low` &rarr; `critical` &rarr; `out-of-stock`.
* **Owner Module**: Inventory.
* **Source of Truth**: [inventoryStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/inventory/store/inventoryStore.ts).
* **Consumers / Modifiers**: POS, Purchasing.
* **On Cancellation**: N/A.
* **On Transfer**: N/A.
* **On Refund**: Stock is adjusted to restore quantities if items are not wasted.
* **Immutable Data**: `ingredientId`, `skuCode`.
* **Editable Data**: `currentStock`, `minimumStockLevel`, `averageCostPrice`, `supplierId`, `status`.

### 11. Recipe / Ingredient Consumption
* **Description**: Mappings that define how much raw stock is deducted when a menu item is sold.
* **Creator**: Head Chef.
* **Creation Trigger**: Configured during menu setup.
* **Lifecycle / Statuses**: `active` &rarr; `archived`.
* **Owner Module**: Inventory.
* **Source of Truth**: [inventoryStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/inventory/store/inventoryStore.ts).
* **Consumers / Modifiers**: POS Checkout.
* **On Cancellation**: N/A.
* **On Transfer**: N/A.
* **On Refund**: N/A.
* **Immutable Data**: `recipeId`, `menuItemName`.
* **Editable Data**: `ingredientsList` (Ingredient ID + quantity).

### 12. Purchase Order (PO)
* **Description**: A formal request sent to a supplier to buy raw materials at agreed rates.
* **Creator**: Purchase Officer.
* **Creation Trigger**: Created when inventory levels fall below safety thresholds.
* **Lifecycle / Statuses**: `draft` &rarr; `approved` &rarr; `sent` &rarr; `completed` &rarr; `cancelled`.
* **Owner Module**: Purchasing.
* **Source of Truth**: [purchasingStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/purchasing/store/purchasingStore.ts).
* **Consumers / Modifiers**: Inventory, Finance.
* **On Cancellation**: Status becomes `cancelled`.
* **On Transfer**: N/A.
* **On Refund**: N/A.
* **Immutable Data**: `poId`, `supplierId`, `creationDate`, `requestedItems`.
* **Editable Data**: `status`, `deliveryDateEstimate`.

### 13. GRN (Goods Receipt Note)
* **Description**: A record of items received at the loading dock, logging actual vs. damaged quantities.
* **Creator**: Store Keeper.
* **Creation Trigger**: Created upon receiving a supplier shipment.
* **Lifecycle / Statuses**: `draft` &rarr; `submitted` (stock updated).
* **Owner Module**: Purchasing.
* **Source of Truth**: [purchasingStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/purchasing/store/purchasingStore.ts).
* **Consumers / Modifiers**: Inventory, Finance.
* **On Cancellation**: N/A.
* **On Transfer**: N/A.
* **On Refund**: N/A.
* **Immutable Data**: `grnNumber`, `poId`, `supplierId`, `receivedItemsList`, `date`.
* **Editable Data**: `status`.

### 14. Supplier Invoice
* **Description**: The billing document received from a supplier matching the GRN quantities, representing accounts payable.
* **Creator**: Supplier (entered by Accountant).
* **Creation Trigger**: Generated when a GRN is submitted.
* **Lifecycle / Statuses**: `unpaid` &rarr; `paid` &rarr; `overdue`.
* **Owner Module**: Finance.
* **Source of Truth**: [financeStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/finance/store/financeStore.ts).
* **Consumers / Modifiers**: Purchasing, Reports.
* **On Cancellation**: Voided or disputed invoices are marked `cancelled`.
* **On Transfer**: N/A.
* **On Refund**: N/A.
* **Immutable Data**: `invoiceId`, `grnNumber`, `supplierId`, `totalPayableAmount`, `creationDate`.
* **Editable Data**: `status`, `paymentDate`, `referenceNumber`.

### 15. Staff Shift
* **Description**: A scheduled shift pattern for employees (Captain, Cashier, Steward) mapping days to shift patterns.
* **Creator**: Manager.
* **Creation Trigger**: Created during weekly shift planning.
* **Lifecycle / Statuses**: `scheduled` &rarr; `in-progress` (clocked in) &rarr; `completed` (clocked out) &rarr; `absent`.
* **Owner Module**: Staff.
* **Source of Truth**: [staffStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/staff/store/staffStore.ts).
* **Consumers / Modifiers**: Finance (payroll), Kitchen KDS.
* **On Cancellation**: Marked `absent` or `cancelled`.
* **On Transfer**: Shift reallocated to another employee.
* **On Refund**: N/A.
* **Immutable Data**: `shiftAllocationId`, `employeeId`, `date`, `shiftType`.
* **Editable Data**: `status`, `actualClockIn`, `actualClockOut`.

### 16. CRM Customer Visit
* **Description**: A visit log record captured upon POS checkout completion.
* **Creator**: POS checkout.
* **Creation Trigger**: Created automatically when a customer completes payment.
* **Lifecycle / Statuses**: `logged`.
* **Owner Module**: CRM.
* **Source of Truth**: [crmStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/crm/store/crmStore.ts).
* **Consumers / Modifiers**: Analytics.
* **On Cancellation**: Associated visit logs are voided.
* **On Transfer**: N/A.
* **On Refund**: Visit spend is updated to 0 or marked refunded.
* **Immutable Data**: `visitId`, `customerId`, `invoiceNumber`, `billAmount`, `date`.
* **Editable Data**: `feedbackRating`, `feedbackComments`.

### 17. Analytics Transaction
* **Description**: An aggregated sales record stored for performance analytics.
* **Creator**: POS System.
* **Creation Trigger**: Created when an invoice is finalized.
* **Lifecycle / Statuses**: `committed`.
* **Owner Module**: Analytics.
* **Source of Truth**: [cartStore.ts](file:///d:/Scripters%20Zone/Hotel_V2/src/features/pos/store/cartStore.ts) (`dineflow_recent_orders`).
* **Consumers / Modifiers**: Analytics.
* **On Cancellation**: Voided invoices log a corresponding reversal entry.
* **On Transfer**: N/A.
* **On Refund**: Logs a reversal entry.
* **Immutable Data**: `logId`, `timestamp`, `revenueImpact`, `dishCountImpact`, `categoryType`.
* **Editable Data**: None.

### 18. Report Data
* **Description**: Structured business metrics compiled for system audits.
* **Creator**: Reports Engine.
* **Creation Trigger**: Compiled on-demand when a user views or schedules reports.
* **Lifecycle / Statuses**: `compiled` &rarr; `archived`.
* **Owner Module**: Reports.
* **Source of Truth**: POS, Finance, and Inventory stores.
* **Consumers / Modifiers**: Manager / Owner.
* **On Cancellation**: N/A.
* **On Transfer**: N/A.
* **On Refund**: N/A.
* **Immutable Data**: Compiled numbers representing past time windows.
* **Editable Data**: Report configuration filters.

---

## 2. Source-of-Truth Model

To prevent duplicate states and synchronization bugs, we define the strict mapping rules below:

```
[POS Page] & [Menu Management]
     │
     └──> Source of Truth: menuStore (dineflow_menu_items)
          Pricing, availability, and modifiers are managed here.
          POS queries this store directly during cart operations.

[Table Seating] & [POS Cart]
     │
     └──> Source of Truth: restaurantStore (tables config map)
          Tracks table states (occupied, available, cleaning).
          tableStore operates as a method wrapper calling restaurantStore.updateTable().
          Cart drafts are persisted in cartStore (dineflow_table_carts) matching tableId.

[KDS Page] & [Live Kitchen Monitor]
     │
     └──> Source of Truth: kitchenStore (dineflow_kitchen_orders)
          Tracks active kitchen tickets.
          POS placeKOT() appends directly to this store.
          Live monitors query kitchenStore.tickets.

[Finance Ledgers] & [Cashier Drawer Shifts]
     │
     └──> Source of Truth: financeStore (sri_finance_drawers)
          All payments and expenses are registered here.
          POS completePayment() increments cashier shift drawer balances in this store.
```

---

## 3. Core Transaction Lifecycle

The diagram below represents the lifecycle states of an Order and its downstream financial transactions:

```mermaid
stateDiagram-v2
    [*] --> Draft : Customer Seated / Cart Created
    Draft --> KotPlaced : "Place KOT" clicked
    KotPlaced --> Draft : Add additional items
    KotPlaced --> Billed : "Bill Preview" requested
    Billed --> Completed : Payment Verified
    Completed --> [*] : Table released
    
    Draft --> Cancelled : "Clear Cart" / Cancel Order
    KotPlaced --> Cancelled : Order Voided (Manager PIN required)
    Billed --> Cancelled : Order Voided (Manager PIN required)
    Completed --> Refunded : Refund Requested (Manager PIN required)
```

---

## 4. Cross-Module Data Flow

Below is the complete functional path for the **Dine-In Customer Journey**:

```mermaid
flowchart TD
    %% Define Steps
    Start([1. Guest Seated]) --> TableAssign[2. Table status changes to Occupied in TableStore]
    TableAssign --> CartCreate[3. Cart draft initialized in POS CartStore]
    CartCreate --> AddItems[4. Steward adds items to cart]
    AddItems --> PlaceKOT[5. Steward clicks 'Place KOT' in POS]
    
    PlaceKOT --> KOTGen[6. New items marked KOT Placed in cartStore]
    PlaceKOT --> KDSTicket[7. KDS ticket appended to kitchenStore]
    
    KDSTicket --> Prep[8. Chef marks KDS ticket Preparing]
    Prep --> Ready[9. Chef marks KDS ticket Ready]
    Ready --> Serve[10. Steward serves items to table]
    
    Serve --> ExtraItems{Add more items?}
    ExtraItems -- Yes --> AddItems
    ExtraItems -- No --> BillPreview[11. Steward clicks 'Bill Preview' in POS]
    
    BillPreview --> PayCheck[12. Cashier processes Payment]
    PayCheck --> InvoiceGen[13. Finalized Invoice appended to recentOrders]
    InvoiceGen --> TableRelease[14. Table status changes to Available/Cleaning in restaurantStore]
    InvoiceGen --> InvDeduct[15. Ingredients deducted from inventoryStore based on recipes]
    InvoiceGen --> FinanceAdd[16. Payment total added to active drawer shift in financeStore]
    InvoiceGen --> CRMLog[17. Customer visit counts, points, and spend updated in crmStore]
    InvoiceGen --> AnalLog[18. Hourly and category metrics updated in analyticsStore]
    
    TableRelease --> End([19. Table released])
```

---

## 5. Scenario Matrix

This matrix outlines the source store updates, destination stores, expected results, error paths, and audit trail requirements for key scenarios.

| Scenario | Action | Source Store | Record Created/Updated | Destination Store | Expected Result | Failure / Error Case | Audit / History Requirement |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **A** | Walk-in checkout | `cartStore` | Order completed status, recent orders array. | `restaurantStore` (table status available), `inventoryStore` (stock reduction), `financeStore` (shift cash). | Payment settles, table becomes available, cash drawer expected total increases, inventory stock drops. | Payment fails or is declined. Cart remains open, and the table stays occupied. | Invoice stored in `dineflow_recent_orders` with timestamp and transaction reference. |
| **B** | Seated reservation | `reservationStore` | Reservation status seated, Table status occupied. | `restaurantStore` (table status), `cartStore` (initializes session metadata). | Table status updates to occupied, guest details show in POS cart panel. | Target table is occupied. System displays error, preventing seating. | Reservation log tracks status change timestamp. |
| **C** | Multiple KOTs | `cartStore` | Creates KOT record. | `kitchenStore` (ticket queue). | Kitchen display screen shows new cooking ticket. | Cart contains no new items. KOT dispatch fails. | Digital KOT ledger retains immutable record of items sent. |
| **D** | Add items post-KOT | `cartStore` | Updates active cart draft. | None. | New items appear as unplaced (green) alongside placed items. | Table draft is lost or cart clears. Cart recovery fails. | Cart draft is saved to localStorage under `dineflow_table_carts`. |
| **E** | Cancel item post-KOT | `cartStore` | Removes item from active cart. | `kitchenStore` (updates ticket queue). | Item is removed from the cart, and KDS ticket highlights the cancellation. | Chef has already finished cooking the item. | Log cancellation with employee ID and reason. |
| **F** | Cancel order | `cartStore` | Clears active cart draft. | `restaurantStore` (table status available), `kitchenStore` (cancels tickets). | Cart clears, table is released, kitchen tickets are voided. | Manager PIN is missing or invalid. Action is blocked. | Void log records order number, waiter, and reason. |
| **G** | Table transfer | `tableStore` | Table status transfers. | `restaurantStore` (updates tables), `cartStore` (transfers active cart drafts). | Table 2 details and cart items transfer to Table 4. Table 2 status becomes cleaning. | Target table is occupied. Transfer fails. | Log table transfer in table activity audit trail. |
| **H** | Table merge | `tableStore` | Table capacity updates. | `restaurantStore` (sets child table inactive), `cartStore` (combines cart drafts). | Combined tables map to a single POS bill. | Target table is occupied. Merge fails. | Log table merge. |
| **I** | Split payment | `cartStore` | Generates multiple sub-invoices. | `financeStore` (payout shifts). | Separate payments are processed, and the table is released only when the final split is paid. | Split amounts do not sum to total. Checkout fails. | Log child invoices linked to parent invoice. |
| **J** | Cash payment | `cartStore` | Generates finalized invoice. | `financeStore` (increments expected cash). | Cash transaction complete, cashier expected cash shifts update. | Cashier enters a payment amount less than the bill total. | Reconciled transaction saved. |
| **K** | UPI payment | `cartStore` | Generates finalized invoice. | `financeStore` (increments expected UPI). | Transaction complete, UPI expected total updates. | UPI reference ID is empty or invalid. | Log UPI transaction reference ID. |
| **L** | Failed payment | `cartStore` | Payment status failed. | None. | Checkout halts, displaying error. Cart remains open. | Checkout screen hangs, clearing the cart. | Log failed transaction in audit log. |
| **M** | Invoice refund | `cartStore` | Invoice status refunded. | `financeStore` (decrements cash drawer), `inventoryStore` (adjusts stock). | Sales total decreases, cash payout is recorded, and stock levels are restored. | Manager PIN is missing or invalid. Refund fails. | Log refund invoice with manager approval ID and reason. |
| **N** | Out-of-stock check | `inventoryStore` | Stock item level updates. | `cartStore` (updates POS item status). | Out-of-stock items are disabled in the POS menu. | POS displays stale stock cache, allowing checkouts. | System logs low-stock warning. |
| **O** | GRN stock receipt | `purchasingStore` | Submits Goods Receipt (GRN). | `inventoryStore` (stock updates), `financeStore` (records accounts payable). | Inventory stock levels increase, and unpaid supplier invoice is logged. | Item SKU is missing or invalid. | Log GRN matching supplier invoice details. |
| **P** | Stock adjustment | `inventoryStore` | Stock level updates. | `financeStore` (logs expense). | Stock levels update, and variance values are logged. | Physical count is negative. | Log physical count and variance reason. |
| **Q** | Cashier closing | `financeStore` | Drawer shift status closed. | None. | Cashier shift expected totals are reconciled against actual counts. | Discrepancies exceed threshold, triggering manager audit. | Log cashier counted amounts and variance. |
| **R** | Daily reconciliation | `financeStore` | Reconciles ledger. | None. | Manager reconciles POS invoice transactions against shift cash. | Reconciliation does not match POS totals. | Log reconciled status. |
| **S** | CRM customer visits | `cartStore` | Customer profile updates. | `crmStore` (increments visits and spend). | Customer visits count and spent average update on checkout. | Customer ID is missing or invalid. | Log customer visit details. |

---

## 6. 3-Star Must-Have Features

For a standard, single-operation restaurant, the following features are **critical** and must be fully functional:

1. **POS Billing & Payment Settlement**: Settle orders via Cash, UPI, and Card. Add expected sales amounts to cashier drawer shifts in the Finance store.
2. **Real-time KOT to KDS Sync**: POS KOT placement must send tickets to the kitchen display screen immediately.
3. **Menu Management & Pricing Sync**: Category and item edits in the Menu module must update the POS catalog in real time.
4. **Standard Inventory Deductions**: POS checkouts must decrease raw stock levels in `dineflow_inventory_items` based on recipe mappings.
5. **Basic Table Status Tracking**: Tables page seating actions (seated, reserved, cleaning) must update table status in `restaurantStore`.
6. **Active Table Cart Recovery**: Ensure occupied tables reload their active cart items with correct menu pricing instead of mock estimates.
7. **Table Transfers**: Move active cart drafts when transferring sessions between tables.
8. **Cashier Shifts & Closing**: cashiers must open shifts, register cash transactions, and enter actual drawer values during closures.
9. **Basic Reservation Ledger**: Manage walk-ins and reservation bookings, updating table availability.

---

## 7. Optional / Future Features

These features are useful but optional, and can be implemented after the core modules are integrated:

1. **CRM loyalty Program**: Automatically tracking visits, average spent totals, and loyalty points.
2. **Supplier Directory & Contacts**: Storing contact information, ratings, and agreements for procurement vendors.
3. **Audit Log Tracking**: Recording detailed cashier actions (pin void entries, updates) in the database.
4. **Scheduled PDF Reports**: Automating weekly report generation and email notifications.

---

## 8. Features to Defer

The following features should be deferred to future enterprise releases:

1. **Multi-Branch Analytics & Setup**: DineFlow will focus on a **single-outlet configuration**, removing multiple location dropdown fields and branch compare tabs.
2. **Split Bill Module**: Full split bill validation is deferred. POS checkout will process single billing entries for simplified cashier workflows.
3. **Advanced Table Merging**: Merging multiple tables and combining POS bills will be deferred. Managers will handle larger parties using single custom-sized tables.
4. **AI-Driven Purchase Predictions**: Automated restocking predictions will be replaced by standard safety limit warnings.

---

## 9. Current DineFlow Integration Gaps

These critical gaps must be fixed to align DineFlow with the target Business Transaction Model:

1. **POS-to-KDS Disconnect**: `placeKOT` does not write to the kitchen ticket queue (`dineflow_kitchen_orders`). This results in orders appearing on the KDS screen only after payment is completed.
2. **Inventory Key Mismatches**: Purchasing GRNs write to the wrong local storage key (`sri_inventory_items` instead of `dineflow_inventory_items`), preventing received quantities from updating stock levels.
3. **Pre-Seeded Mock Ledgers**: The Finance, Analytics, and Reports pages use hardcoded constants instead of querying live invoices.
4. **Table Transfer Cart Losses**: Moving guests to new tables does not transfer their active cart drafts.
5. **Generic Cart Recoveries**: Reloading occupied tables from storage overwrites the cart with a generic "Existing Table Guest" profile and sets item prices to a mock estimate of ₹100.

---

## 10. Recommended Implementation Order

To resolve these integration gaps, we recommend implementing fixes in the following order:

### Phase 1: Core Kitchen & Inventory Pipes (High Priority)
1. **POS-to-Kitchen Pipe**:
   * Align `cartStore` and `kitchenStore` to share a single source of truth for active cooking tickets. KOTs generated in the POS must appear immediately on the KDS page as `pending` before checkout.
2. **Standardize Inventory Storage Key**:
   * Align the inventory key across `purchasingStore` and `inventoryStore` using the key `dineflow_inventory_items`.
3. **Fix POS Stock Deductions**:
   * Ensure POS payments trigger recipe deductions in `dineflow_inventory_items`.

### Phase 2: Active Seating & Cart Sync
4. **Fix Table Transfer Drafts**:
   * Update `tableStore` to transfer active cart entries in `dineflow_table_carts` when a table is moved.
5. **Fix Recovered Cart Price Calculation**:
   * Update `cartStore` to query the menu store for actual item prices when reloading occupied table drafts, instead of using the hardcoded ₹100 mock value.

### Phase 3: Financial & CRM Ledger Integration
6. **Connect POS Checkouts to Finance Drawer**:
   * Update POS checkout to increment the cash/UPI/card balances of the active shift in `financeStore`.
7. **Verify Dynamic Shift Drawer expected closing**:
   * Update the expected closing calculations in `financeStore` to compute totals from live POS transactions.
8. **Link POS Checkout to CRM Loyalty Accounts**:
   * Update POS checkout to update points, visits, and average spend for the selected customer in `crmStore`.

### Phase 4: Reports & Analytics Automation
9. **Automate Reports Generator**:
   * Update `ReportViewer.tsx` to query order histories, expenses, and tax pools, replacing the static mock report previews.
10. **Link Analytics to Live Transaction Stores**:
    * Update `analyticsStore.ts` to calculate revenue, hourly trends, and dish performance from actual POS checkout logs.

---

## 11. Definition of Done

The integration will be considered complete when it meets the following criteria:

* [ ] **Kitchen Sync**: Active KOTs appear on the KDS screen in real-time, and status changes in the kitchen update the order state.
* [ ] **Inventory Sync**: Goods Receipts increase stock levels, and POS checkouts decrease stock levels based on recipes, using the standardized `dineflow_inventory_items` key.
* [ ] **Table Transfer Sync**: Transferring a table moves both the guest metadata and the active cart draft.
* [ ] **Financial Sync**: Expected shift closing balances are calculated from live POS transactions.
* [ ] **CRM Sync**: POS payments update customer loyalty points, visit histories, and average spends.
* [ ] **Persistence**: All state updates are correctly written to and retrieved from `localStorage` under standardized keys.
