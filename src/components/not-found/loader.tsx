"use client";

import dynamic from "next/dynamic";

export const NotFoundLoader = dynamic(() => import("./view").then((m) => m.NotFoundView));
