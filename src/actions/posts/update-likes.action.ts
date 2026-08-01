import { actions, defineAction } from "astro:actions";
import { z } from "astro:content";
import { db, Posts, eq } from "astro:db";
import { obtienePosts } from "./get-post-likes.action";


export const updatePostLikes = defineAction({
    accept: 'json',
    input: z.object({
        postId: z.string(),
        increment: z.number()
    }),
    handler: async ({ postId, increment }) => {

        // Al expandir la accion anterior nos ahorramos de hacer la consulta de nuevo, 
        // ya que el post ya existe en la base de datos.
        // const posts = await db.select().from(Posts).where(eq(Posts.id, postId));

        try {
            
        const { exists, likes } = await obtienePosts(postId)
        if (!exists) {
        const newPost = {
          id: postId,
          title: 'Post not found',
          likes: 0
        }
        await db.insert(Posts).values(newPost)
      }
      await db.update(Posts)
        .set({ likes: likes + increment })
        .where(eq(Posts.id, postId))
      return true;
            
        } catch (error) {
            return false;
        }
    }
});
    



