import { getArtifact } from "@/lib/r2";
import ReviewPageClient from "../ReviewPageClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ThumbnailReviewPage({ params }: PageProps) {
  const { id } = await params;
  const content = await getArtifact(id, "thumbnail");
  
  if (!content) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-red-400">Thumbnail spec not found</h2>
        <p className="text-gray-400 mt-2">Workflow: {id}</p>
      </div>
    );
  }
  
  return <ReviewPageClient id={id} stage="thumbnail" content={content} />;
}
