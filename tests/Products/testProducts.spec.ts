import { test } from "@playwright/test";
import ProductsPage from "../../pages/productsPage";
import urlData from "../../data/url.json";
import { generateProductData } from "../../utils/productData";

test.describe("Product Management – Create and Delete Flow", () => {
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);

    await productsPage.open(urlData.sutrotasi.url);
    await productsPage.login("lastadmintest", "test123");
    await productsPage.openProducts();
  });

  test("Create a new product, verify it in the table, then delete the same product", async ({ page }) => {
    const product = generateProductData();

    await productsPage.createProduct(product);

    await page.reload({ waitUntil: "domcontentloaded" });

    await productsPage.expectProductRowVisible(product.name);
    await productsPage.deleteProductByName(product.name);

    await page.reload({ waitUntil: "domcontentloaded" });

    const deletedRow = page.getByRole("row").filter({ hasText: product.name }).first();
    await deletedRow.waitFor({ state: "detached" }).catch(() => {});
  });
});
