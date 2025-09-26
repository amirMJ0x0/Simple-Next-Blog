import BlogCard from '@/components/blog/blog-post-card';
import Container from '@/components/ui/container';
import prismadb from '@/libs/prismadb';
import { Post } from '@prisma/client';

const Blog = async () => {
  const posts: Post[] = await prismadb.post.findMany({
    orderBy: {
      id: 'asc',
    },
  });

  return (
    <div>
      <Container className='sm:pt-8'>
        <div className='grid grid-cols-1 gap-8 divide-y sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
          {posts.map((post) => (
            <BlogCard {...post} key={post.id} />
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Blog;
