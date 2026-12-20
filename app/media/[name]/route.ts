import { readFile } from "node:fs/promises";
import { live } from "../../../edition/site";
export const dynamic = "force-dynamic";
export async function GET(
  _: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  if (live().some((r) => r.art === "/media/" + name)) {
    try {
      return new Response(
        new Uint8Array(
          await readFile(process.cwd() + "/edition/media/" + name),
        ),
        {
          headers: {
            "Content-Type": name.endsWith(".png")
              ? "image/png"
              : name.endsWith(".jpg")
                ? "image/jpeg"
                : "image/webp",
            "Cache-Control": "private, no-store",
          },
        },
      );
    } catch {}
  }
  return new Response(null, { status: 404 });
}
