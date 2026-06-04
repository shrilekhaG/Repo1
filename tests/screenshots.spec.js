/*const { selectors } = require("playwright")

//css selector- fast locator
1. id selectors
syntax = #id value or tagname#id value
2. class selector
syntax = .class value/ tagname.classvalue
3. Attribute selectors
syntax = [attribute name="attribute value"] or tagname[attribute name=["attribute value"]
*/
import{test,expect} from "@playwright/test"
test("full dom", async ({page})=>{
    await page.goto("https://www.facebook.com/")
    await page.waitForTimeout(3000)
    await page.screenshot({path:"facebook.png",fullPage:true})
})