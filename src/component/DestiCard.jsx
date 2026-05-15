import { Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const DestiCard = ({ item }) => {
  return (
    <div className="h-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
      {/* Image */}
      <div className="relative h-60 overflow-hidden">
        <Image
          alt={item.destinationName}
          src={item.imageUrl}
          fill
          className="object-cover transition-transform duration-500 hover:scale-110"
        />

        {/* Category Badge */}
        <div className="absolute left-4 top-4 rounded-3xl bg-white/90 px-3 py-1 text-sm font-semibold text-black shadow">
          {item.category}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-4 p-5">
        {/* Top */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-gray-500">{item.country}</p>

            <h1 className="mt-1 text-2xl font-bold text-gray-800">
              {item.destinationName}
            </h1>
          </div>

          <div className="rounded-xl bg-blue-100 px-3 py-2 text-sm font-semibold text-blue-600">
            {item.duration} Days
          </div>
        </div>

        {/* Description */}
        <p className="line-clamp-2 text-sm text-gray-600">{item.description}</p>

        {/* Bottom */}
        <div className="flex items-center justify-between border-t pt-4">
          <div>
            <p className="text-sm text-gray-500">Starting From</p>

            <h2 className="text-2xl font-bold text-green-600">
              ${item.price}
              <span className="text-sm font-medium text-gray-500">/person</span>
            </h2>
          </div>

          <Link href={`/destination/${item._id}`}>
            <Button className="rounded-xl bg-black px-5 py-2 font-semibold text-white transition hover:bg-gray-800">
              Details Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DestiCard;
