# What SPC still needs to supply

Everything on the live pages comes from the SPC Earthing and SPC Wire & Cable
catalogues, or from what Mohit Goel said on 1 Jan 2027. These items are still
missing. None of them shows as a placeholder on a live page.

## Held off the live site

`lib/site.ts` → `heldPages` hides these pages (404) and all links to them.
Remove a path from `heldPages` once its content is in.

- **/promoters**: promoter names, roles, short bios and photos (`app/promoters/page.tsx`).
- **/contact**: addresses, phone numbers and emails for the Dubai, Montreal and
  Hong Kong offices (`lib/site.ts` → `offices`).

## Fill in when ready (the page works without them)

- **WhatsApp number** (`lib/site.ts` → `whatsapp`). The WhatsApp buttons appear
  once it is set.
- **Certificate PDFs** (`app/certificates/page.tsx`): CE, ISO, the European lab
  test report and the earthing compound certificate. Put the PDFs in
  `public/downloads` and set `file`. Until then each card says "Request a copy".
  Also confirm the European lab's name and which IEC 62561 parts each test covers.
- **"Price from" bands** (`lib/products.ts` → `priceFrom`). Until set, products
  show "Price on request".
- **Datasheets, drawings and the standard each earthing product meets**
  (`lib/products.ts` → `datasheet`, `standard`). The earthing catalogue names no
  standards for earthing products, so none are claimed.
- **Dealers** (`app/dealers/page.tsx` → `dealers`), as distributors are appointed.
- **Quote form inbox**: the form opens the visitor's email app addressed to
  info@spcvolt.com. Connect it to a lead inbox or CRM later.
- **Case studies and blog** from the 90-day plan: not built yet.
