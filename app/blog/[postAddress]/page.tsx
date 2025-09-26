import Container from '@/components/ui/container';
import prismadb from '@/libs/prismadb';
import Image from 'next/image';
import { notFound } from 'next/navigation';

type SinglePostProps = {
  params: {
    postAddress: string;
  };
};
const SinglePost = async ({ params }: SinglePostProps) => {
  const { postAddress } = await params;
  const post = await prismadb.post.findUnique({
    where: {
      address: decodeURI(postAddress),
    },
  });

  if (!post) notFound();
  return (
    <div>
      <Container>
        <div className='flex flex-col gap-y-10'>
          <div className='shadow-lgmd:h-96 relative h-60 w-full overflow-hidden rounded-b-md'>
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes='100vw'
              className='object-cover object-top'
              quality={100}
            />
          </div>
          <div className='space-y-4'>
            <h1 className='text-3xl font-bold'>{post.title}</h1>
            <p className='text-justify text-lg'>{post.body}</p>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default SinglePost;
