const {test, expect}=require("@playwright/test");
const { text } = require("stream/consumers");

test('my browser context',async ({browser})=>{

    const b=await browser.newContext();
    const page=await b.newPage();
    const username="udaykiran@gmail.com";
    const passwrd="Tester@4084";
    const products=page.locator(".card-body");
    const prdname="iphone 13 pro";
    
    
    await page.goto("https://rahulshettyacademy.com/client");

    await page.locator("#userEmail").fill(username);
    await page.locator("#userPassword").fill(passwrd);
    
    //const pagepromise=page.waitForEvent("page");
    //const newpage=await pagepromise;
        
    await page.locator("#login").click();
   
    await page.waitForLoadState("networkidle");
    
     

    //const cnt=await products.locator("b").count();
    //console.log(cnt);
     //await page.locator('.card-body h5', { hasText: /^iphone 13 pro$/i }).locator('button',).click(); 
   
   
   
     await page.locator('.card-body', {
  has: page.locator('h5', { hasText: /^iphone 13 pro$/i })
})
.locator('button', { hasText: /^ Add To Cart$/i })
.click();


   // for (let i=0;i<cnt;i++){
    //  console.log(products.nth(i).locator("b").textContent());
    // if(await  products.nth(i).locator("b").textContent()===prdname)

     // { 
            
         //   await products.nth(i).locator("text= Add To Cart").click();
       //     break;
     //   }

   // }
    
    await page.waitForLoadState("networkidle");
    await page.locator("[routerlink*='cart']").click();
    await page.waitForLoadState("networkidle");



    await expect(page.locator(".cartSection h3")).toHaveText(prdname);

     await page.locator("text=Checkout").click();
     await page.waitForLoadState("networkidle");

     await page.locator("[placeholder='Select Country']").pressSequentially("india");
     
     
     

   await page.locator('.ta-results button', { hasText: /^ India$/i }).click(); 
    

     await page.locator(".actions a").click();
     await page.waitForLoadState("networkidle");
     
     await expect( page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");

     const prdid=await page.locator(".em-spacer-1 label").last().textContent();
     console.log(prdid);
     await page.locator(".em-spacer-1 label").first().click();
     await page.waitForSelector("tbody");

     const prdcnt=await page.locator("tbody tr").count();
     const prdids= page.locator("tbody tr");
     console.log(prdcnt);
     for(let i=0;i<prdcnt;i++){
        console.log("for loop");
        const oderid=await prdids.nth(i).locator("th").textContent();
        
        if(prdid.includes(oderid)){
        console.log(oderid ,"===",prdid);

         await prdids.nth(i).locator("button").first().click();
         break;
        }
      

     }

     await page.waitForLoadState("networkidle");

     const finalordid=await page.locator(".col-text").textContent();
     console.log(finalordid);
     console.log(prdid);

     expect(prdid.includes(finalordid)).toBeTruthy();



    

    
    
  
    
    





});


