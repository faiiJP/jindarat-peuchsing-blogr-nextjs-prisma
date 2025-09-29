import prisma from '../../../lib/prisma';
import { NextApiRequest, NextApiResponse } from 'next';
import { getServerSession } from "next-auth";
import { authOptions } from '../auth/[...nextauth]';
// POST /api/post
// Required fields in body: title
// Optional fields in body: content
export default async function handle(req: NextApiRequest, res: NextApiResponse) {
  const { title, content } = req.body;
  // console.log('=== API Route Debug ===');
  // console.log('Method:', req.method);
  // console.log('Headers:', req.headers);
  // console.log('Body:', req.body);
  // console.log('Body type:', typeof req.body);
  const session = await getServerSession(req, res, authOptions);

  if (!session) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  // ถ้ามี session → ทำงานต่อได้
  res.status(200).json({ message: "Hello " + session.user?.name });
  // const session = await getSession({ req });
  const result = await prisma.post.create({
    data: {
      title: title,
      content: content,
      author: { connect: { email: session?.user?.email } },

    },
  });
  res.json(result);
}

// export default async function handle(req: NextApiRequest, res: NextApiResponse) {
//   console.log('=== API Route Debug ===');
//   console.log('Method:', req.method);
//   console.log('Headers:', req.headers);
//   console.log('Body:', req.body);
//   console.log('Body type:', typeof req.body);
  
//   if (req.method !== 'POST') {
//     return res.status(405).json({ error: 'Method not allowed' });
//   }

//   try {
//     const { title, content } = req.body;
    
//     console.log('Extracted title:', title, 'type:', typeof title);
//     console.log('Extracted content:', content, 'type:', typeof content);
    
//     if (!title || title.trim() === '') {
//       console.log('Title validation failed');
//       return res.status(400).json({ error: 'Title is required and cannot be empty' });
//     }
    
//     if (!content || content.trim() === '') {
//       console.log('Content validation failed');
//       return res.status(400).json({ error: 'Content is required and cannot be empty' });
//     }

//     // ... rest of your API logic
//   } catch (error) {
//     console.error('API Error:', error);
//     res.status(500).json({ error: error.message });
//   }
// }