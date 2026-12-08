import Container from "@/components/shared/Container";
import PageHeading from "@/components/shared/PageHeading";
import StoryChapters from "@/features/story/StoryChapters";

export default function StoryPage() {
  return (
    <Container className="py-24 lg:pt-32">
      <PageHeading title="Story" titleHighlighted="around domovyk." />
      <StoryChapters />
    </Container>
  );
}
