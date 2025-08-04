# Bug Report BUG002

## Bug Summary
Search filters reset unexpectedly when navigating back from product details page

## Bug ID
BUG002

## Severity
Low

## Priority
Medium

## Environment
- **Browser**: Firefox 121.0
- **OS**: macOS Ventura 13.6
- **Application Version**: 2.1.3
- **Test Environment**: Staging

## Preconditions
1. User is logged in
2. Product catalog contains multiple categories and price ranges

## Steps to Reproduce
1. Navigate to product catalog
2. Apply category filter "Electronics"
3. Apply price range filter "$100 - $500"
4. Click on any product to view details
5. Click browser back button to return to catalog

## Expected Result
Applied filters (Electronics, $100-$500) should remain active and products should still be filtered

## Actual Result
All filters are reset and full product catalog is displayed without any filters applied

## Additional Information
- Issue occurs with browser back button only
- Using in-app navigation maintains filters correctly
- Affects user experience when browsing filtered results

## Workaround
Use in-app "Back to Catalog" button instead of browser back button

## Screenshots
![Filter Reset Issue](../screenshots/filter-reset-bug.png)

## Reporter
QA Tester

## Date Reported
2024-01-16

## Status
Open