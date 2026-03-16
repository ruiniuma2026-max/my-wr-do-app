import { NextResponse } from "next/server";
import * as lucideIcons from 'lucide-static';  // 改这里

import { toCamelCase } from "@/lib/utils";

export async function GET(req: Request) {
  try {
    const { searchParams: sp } = new URL(req.url);

    const iconInfo = {
      type: sp.get("type") === "svg" ? "svg" : "text",
      value: sp.get("value") || `sparkles`,
      width: Number(sp.get("w") || "128"),
      height: Number(sp.get("h") || "64"),
      animate: Boolean(sp.get("animate") === "true"),
      fillStyle: {
        fillType: sp.get("fillType") === "Solid" ? "Solid" : "Linear",
        primaryColor: sp.get("primaryColor") || "#FC466B",
        secondaryColor: sp.get("secondaryColor") || "#3F5EFB",
        angle: sp.get("angle") || "45",
        clip: Boolean(sp.get("clip") === "true"),
      },
      background: {
        radialGlare: Boolean(sp.get("radialGlare") === "true"),
        noiseTexture: false,
        noiseOpacity: Number(sp.get("noiseOpacity") || "50"),
        radius: sp.get("radius") || "12",
        strokeSize: Number(sp.get("strokeSize") || "0"),
        strokeColor: sp.get("strokeColor") || "#FFFFFF",
        strokeOpacity: sp.get("strokeOpacity") || "100",
      },
      icon: {
        color: sp.get("color") || "#FFFFFF",
        size: Number(sp.get("size") || "32"),
        family: sp.get("family") || "sans-serif",
      },
    };

    let svgString = "";
    let svgClipString = "";
    if (iconInfo.type === "svg") {
      const iconD = (lucideIcons as { [key: string]: any })[  // 改这里
        toCamelCase(iconInfo.value)
      ];

      const regex = /<svg.*?>(.*?)<\/svg>/;
      const match = iconD?.match(regex);

      svgString = `
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="${iconInfo.icon.size}"
          height="${iconInfo.icon.size}"
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="${iconInfo.icon.color}"
          stroke-width="2" 
          stroke-linecap="round" 
          stroke-linejoin="round"  
          alignment-baseline="middle" 
          x="${(iconInfo.width - iconInfo.icon.size) / 2}"
          y="${(iconInfo.height - iconInfo.icon.size) / 2}">
          ${match?.[1] || ''}
        </svg>
        `;
      // ... 其余代码保持不变
    }
    // ... 其余代码保持不变
  } catch (error) {
    return NextResponse.json({ message: "Something error" }, { status: 500 });
  }
}
