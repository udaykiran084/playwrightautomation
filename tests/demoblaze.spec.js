const {test,expect}=require("@playwright/test");
const { readExcel } = require('../utils/excelreader');
const testData = readExcel('Sheet1');

const username="uday4084";
const passwrd="1234";
const url="https://www.demoblaze.com/index.html";
const usernamecheck= "Welcome uday4084";

test.skip('demoblaze_logintest',async({browser})=>{
const b= await browser.newContext();
const page=await b.newPage();

await page.goto(url);

await page.locator('#login2').click();

await page.locator('#loginusername').fill(username);
await page.locator('#loginpassword').fill(passwrd);

await page.locator('.btn-primary', { hasText: /^Log in$/i }).click();
//await page.waitForLoadState("networkidle");

await expect(page.locator('#nameofuser')).toHaveText(usernamecheck);

const namecheck=await  page.locator('#nameofuser').textContent();
console.log(namecheck);
await page.pause();

});



testData.forEach(data => {

test('demoblaze_addingproductstocart '+data.name,async ({browser})=>{
const b= await browser.newContext();
const page=await b.newPage();
await page.goto(url);
await page.locator('#login2').click();
await page.locator('#loginusername').fill(data.username);
await page.locator('#loginpassword').fill(String(data.pswd));

await page.locator('.btn-primary', { hasText: /^Log in$/i }).click();
//await page.waitForLoadState("networkidle");

page.on('dialog', async dialog => {
  console.log(dialog.message());
  await dialog.accept();
});


await expect(page.locator('#nameofuser')).toHaveText(usernamecheck);

await page.locator(".card-block a",{hasText:data.product1}).click();
//await page.waitForSelector(".price-container").isVisible();
const p1=await page.locator(".price-container").first().textContent();
console.log(p1);
//await page.pause();

await page.locator("a.btn-success").click();


await page.locator("a.nav-link",{hasText:'Home' }).click();

await page.locator(".list-group-item",{hasText:'Phones'}).click();

await page.locator(".card-block a",{hasText:data.product2}).click();

//await page.waitForSelector(".price-container").isVisible();
const p2=await page.locator(".price-container").first().textContent();

console.log(p2);
let totalpriceofprducts=Number(p1.replace(/[^0-9.]/g,''))+Number(p2.replace(/[^0-9.]/g,''));

console.log(totalpriceofprducts);
//await page.pause();
await page.locator("a.btn-success").click();


await page.locator("a.nav-link",{hasText:'Cart' }).click();

let totalprice=await page.locator("#totalp").textContent();

console.log("total price is : "+totalprice);
//await page.pause();


 expect(totalpriceofprducts).toBe(Number(totalprice));

await page.locator(".btn",{hasText:'Place Order'}).click();

await page.locator("#name").fill(data.name);
await page.locator("#country").fill(data.country);
await page.locator("#city").fill(data.city);
await page.locator("#card").fill(String(data.card));
await page.locator("#month").fill(String(data.month));
await page.locator("#year").fill(String(data.year));


await page.locator(".btn",{hasText:'Purchase'}).click();

const s= await page.locator(".sweet-alert h2").textContent();
console.log(s);
const k= await page.locator(".lead").allTextContents();


console.log(k);

await page.locator(".confirm").click();

await page.close();
});
  
});

