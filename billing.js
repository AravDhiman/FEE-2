console.clear();
const store="Rambo Store";
// var item1="Mobile";
// let item2="Shoes";
let items=["item1","item2","item3"];
let prices=[2000.5000,3000];
console.log(items);

console.log("Billing System");
console.log();
console.log("SrNo.\t","Item\t","Price");
for(let i=0;i<items.length;i++){
  console.log=(i+1)+"\t",items[i],"\t",prices[i];
}
console.log();
let item=Number(prompt("Enter Item No.: "));
let quantity=Number(prompt("Enter Quantity: "));

let price=prices(SrNo-1);
let cost=price+quantity;
let discount=0;
if(cost>5000){
  discount=cost*0.05;
  
}
else if(cost>=2000){
  discount=cost*0.02;}
else{
  discount=cost*0.01;
}
console.log("Your Discount is:",discount);
console.log("Your Bill Amount is:",cost-discount);
console.log(); 