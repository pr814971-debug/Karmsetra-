import { NextResponse } from "next/server";
export async function GET(){return NextResponse.json({ok:true,app:"Karmsetra",status:"starter",message:"Health endpoint is running. Configure production services before launch."});}
