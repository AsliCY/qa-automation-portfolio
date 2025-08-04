# Bug Report BUG001

## Bug Summary
Cart quantity does not update correctly when adding the same product multiple times

## Bug ID
BUG001

## Severity
Medium

## Priority
High

## Environment
- **Browser**: Chrome 120.0.6099.109
- **OS**: Windows 11
- **Application Version**: 2.1.3
- **Test Environment**: Staging

## Preconditions
1. User is logged in
2. Product catalog is accessible
3. Shopping cart is empty

## Steps to Reproduce
1. Navigate to product catalog
2. Select product "iPhone 15 Pro"
3. Add quantity 2 to cart
4. Navigate back to catalog
5. Select same product "iPhone 15 Pro"
6. Add quantity 1 to cart
7. Check shopping cart

## Expected Result
Cart should show "iPhone 15 Pro" with quantity 3 (2+1)

## Actual Result
Cart shows "iPhone 15 Pro" with quantity 1 (only the last added quantity)

## Additional Information
- Issue occurs consistently across different products
- Problem exists only when adding same product from catalog page
- Direct quantity update in cart works correctly

## Screenshots
![Cart Quantity Issue](../screenshots/cart-quantity-bug.png)

## Reporter
QA Tester

## Date Reported
2024-01-15

## Status
Open