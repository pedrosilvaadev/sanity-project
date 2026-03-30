# Sanity Studio - Cake Shop

Sanity Studio used to manage data for the cake shop e-commerce.
<img width="1495" height="1005" alt="image" src="https://github.com/user-attachments/assets/02a537c0-c020-48be-96c6-22b3982ee697" />


## Overview

This project defines the content types used by the web application (`cake-shop-web`) and provides an admin interface to create and edit:

- Products
- Customers
- Orders

Current configuration in `sanity.config.ts`:

- `projectId`: `o863j1pm`
- `dataset`: `production`

## Requirements

- Node.js 20+
- npm
- Sanity account/project with access to the dataset

## Installation

```bash
npm install
```

## Scripts

- `npm run dev`: start Studio in development mode
- `npm run build`: create a production build of Studio
- `npm run start`: run Studio in production mode
- `npm run deploy`: deploy hosted Studio to Sanity
- `npm run deploy-graphql`: deploy the project's GraphQL endpoint

## Structure

- `sanity.config.ts`: main Studio configuration
- `schemaTypes/`: content schemas
- `schemaTypes/product.ts`: `product` document
- `schemaTypes/customer.ts`: `customer` document
- `schemaTypes/order.ts`: `order` document

## Data Model

### `product`

- `name` (string, required)
- `slug` (slug, generated from `name`)
- `description` (text)
- `price` (number, required, min 0)
- `images` (array of image)
- `stock` (number, required, min 0)
- `available` (boolean, default `true`)

### `customer`

- `name` (string, required)
- `phone` (string, required)

### `order`

- `customer` (reference to `customer`, required)
- `items` (array):
  - `product` (reference to `product`)
  - `quantity` (number, required, min 1)
  - `price` (number)
- `total` (number)
- `status` (string): `pending`, `paid`, `delivered`
- `createdAt` (datetime, auto-filled)

## Frontend Integration

The application in `cake-shop-web` queries products and creates orders using this same project/dataset.

Main flow:

1. Products are created/updated in Studio.
2. The frontend lists available products (`available == true` and `stock > 0`).
3. At checkout, the frontend sends an order to `POST /api/orders`.
4. The API creates/associates a `customer` and saves the `order` in Sanity.

## Development

To run locally:

```bash
npm run dev
```

Then open the URL shown in the terminal to access Studio.

## References

- Sanity Docs: https://www.sanity.io/docs
- Sanity CLI: https://www.sanity.io/docs/cli
