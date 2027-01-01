import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AboutNav from "@/components/AboutNav";
import PageHero from "@/components/PageHero";
import Placeholder from "@/components/Placeholder";
import { isLive } from "@/lib/site";

export const metadata: Metadata = {
  title: "Promoters",
  description: "The promoters and leadership of SPC.",
};

/**
 * PLACEHOLDER: promoter names, roles, bios and photos. Put photos in
 * /public/images/promoters. Remove "/promoters" from heldPages in lib/site.ts
 * once this is filled in, to publish the page.
 */
const promoters: { name?: string; role?: string; bio?: string }[] = [{}, {}, {}];

export default function Page() {
  if (!isLive("/promoters")) notFound();
  return (
    <>
      <PageHero eyebrow="Promoters" title="The people behind SPC">
        Three generations of family stewardship, leading SPC from its roots in 1958 to a brand with offices in Delhi,
        Dubai, Montreal and Hong Kong.
      </PageHero>
      <AboutNav current="/promoters" />
      <section className="section">
        <div className="container grid grid-3">
          {promoters.map((p, i) => (
            <div key={i} className="card">
              <div className="pd-img" style={{ aspectRatio: "4 / 5", marginBottom: 16 }} />
              <h3>{p.name ?? <Placeholder>Promoter name</Placeholder>}</h3>
              <p className="eyebrow" style={{ marginTop: 6 }}>{p.role ?? <Placeholder>Role</Placeholder>}</p>
              <p>{p.bio ?? <Placeholder>Short bio: background, years in the business, focus at SPC</Placeholder>}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
