import { defineAction } from "astro:actions";
import { z } from "astro:content";
import { db, eq, Posts } from "astro:db";

export const obtienePosts = async (postId: string) => {  
  const posts = await db.select().from(Posts)
    .where(eq(Posts.id, postId))

  if (posts.length === 0) {
   return { likes: 0, exists: false }  
  }

  return { likes: posts.at(0)?.likes ?? 0, exists: true }
}

export const getPostLikes = defineAction({
    input: z.string(),
    handler: obtienePosts
});
    





