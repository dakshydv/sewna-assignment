import { prismaClient } from "@/lib/utils";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const product = await req.json();
  const name = product.name;
  const tagline = product.tagline;
  const specialization = product.specialization;
  const images = product.images;

  try {
    await prismaClient.products.create({
      data: {
        name,
        tagline,
        specialization,
        images,
      },
    });
    return NextResponse.json({
      message: "product added successfully",
      status: 200,
    });
  } catch (err) {
    return NextResponse.json(
      {
        message: "an unknown error occurerd",
        err,
      },
      {
        status: 500,
      }
    );
  }
}

export async function GET() {
  try {
    const products = await prismaClient.products.findMany();
    return NextResponse.json(
      {
        products,
      },
      {
        status: 200,
      }
    );
  } catch (err) {
    return NextResponse.json(
      {
        message: "an unkown error occured",
        err,
      },
      {
        status: 500,
      }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const body = await req.json();
    const id = body.id;
    await prismaClient.products.delete({
      where: {
        id,
      },
    });
    return NextResponse.json(
      {
        message: "product delete successfully",
      },
      {
        status: 200,
      }
    );
  } catch (err) {
    return NextResponse.json(
      {
        err,
      },
      {
        status: 500,
      }
    );
  }
}
