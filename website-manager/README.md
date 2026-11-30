# BMT Business Manager

A standalone website-management application for Babar Mobile Trader.

## Separation and hosting
- All manager application files are contained in this `website-manager/` directory.
- Uses the separate Supabase project **BMT Business Manager**; it does not use BMT-Accounting.
- Designed for the existing GitHub Pages site at `/website-manager/`.
- No paid hosting or card details are required for this static application.

## Main modules
- Owner sign-in and password reset
- Overview dashboard
- Product catalogue management, product images, prices, stock status and visibility
- Existing 37 product entries imported from the current catalogue; stock quantities remain `0` until actual counts are entered because the source catalogue only contained text availability labels.
- Categories
- Orders and order-status updates
- Customer inquiries and status updates
- Homepage banners
- Business contact settings and SEO metadata
- Owner activity log

## Important deployment note
The manager database is separate from the public storefront. Product, banner, contact and SEO edits are saved in the manager database. The public website will show those edits only after its storefront code is connected to this database. Existing public website files and the separate BMT-Accounting application are intentionally not modified by this manager.

## Security
- Browser uses only the Supabase publishable key.
- Database tables use Row Level Security; manager actions require an active manager account.
- Product images are stored in the dedicated `manager-images` bucket.
- Never put a Supabase service-role or secret key in this folder.
