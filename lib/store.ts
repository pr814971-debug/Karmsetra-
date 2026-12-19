"use client";
export type Booking={id:string,proId:string,proName:string,customer:string,phone:string,date:string,time:string,address:string,note:string,amount:number,status:string,created:string};
const KEY="karmsetra_bookings_v1";
export function getBookings():Booking[]{if(typeof window==="undefined")return[];try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch{return[]}}
export function saveBooking(b:Booking){const all=getBookings();localStorage.setItem(KEY,JSON.stringify([b,...all]));}
export function updateBooking(id:string,status:string){localStorage.setItem(KEY,JSON.stringify(getBookings().map(b=>b.id===id?{...b,status}:b)))}
