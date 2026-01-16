import { userDB, postDB, commentDB, likeDB, followDB } from '../db/database.js';

export const resolvers = {
  Query: {
    // Récupérer tous les utilisateurs
    users: async () => await userDB.getAll(),

    // Récupérer un utilisateur par ID
    user: async (_, { id }) => await userDB.getById(id),

    // Récupérer un utilisateur par username
    userByUsername: async (_, { username }) =>
      await userDB.getByUsername(username),

    // Récupérer tous les posts
    posts: async () => await postDB.getAll(),

    // Récupérer un post par ID
    post: async (_, { id }) => await postDB.getById(id),

    // Récupérer les posts d'un utilisateur
    postsByUser: async (_, { userId }) => await postDB.getByUserId(userId),

    // Récupérer le feed (posts des utilisateurs suivis)
    feed: async (_, { userId }) => {
      const follows = await followDB.getAll();
      const posts = await postDB.getAll();

      // Trouver les IDs des utilisateurs suivis
      const followingIds = follows
        .filter((follow) => follow.followerId === userId)
        .map((follow) => follow.followingId);

      // Retourner les posts de ces utilisateurs, triés par date
      return posts
        .filter((post) => followingIds.includes(post.userId))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },

    // Récupérer les commentaires d'un post
    commentsByPost: async (_, { postId }) =>
      await commentDB.getByPostId(postId),

    // Récupérer les likes d'un post
    likesByPost: async (_, { postId }) => await likeDB.getByPostId(postId),

    // Récupérer les abonnés d'un utilisateur
    followers: async (_, { userId }) => await followDB.getFollowers(userId),

    // Récupérer les abonnements d'un utilisateur
    following: async (_, { userId }) => await followDB.getFollowing(userId),
  },

  Mutation: {
    // Créer un utilisateur
    createUser: async (_, { username, email, bio, avatar }) => {
      const users = await userDB.getAll();
      const newUserData = {
        username,
        email,
        bio: bio || null,
        avatar: avatar || `https://i.pravatar.cc/150?img=${users.length + 1}`,
      };
      return await userDB.create(newUserData);
    },

    // Créer un post
    createPost: async (_, { userId, content, imageUrl }) => {
      const newPostData = {
        userId,
        content,
        imageUrl: imageUrl || null,
      };
      return await postDB.create(newPostData);
    },

    // Créer un commentaire
    createComment: async (_, { postId, userId, content }) => {
      const newCommentData = {
        postId,
        userId,
        content,
      };
      return await commentDB.create(newCommentData);
    },

    // Ajouter un like
    addLike: async (_, { postId, userId }) => {
      return await likeDB.add(postId, userId);
    },

    // Retirer un like
    removeLike: async (_, { postId, userId }) => {
      return await likeDB.remove(postId, userId);
    },

    // Suivre un utilisateur
    followUser: async (_, { followerId, followingId }) => {
      return await followDB.follow(followerId, followingId);
    },

    // Ne plus suivre un utilisateur
    unfollowUser: async (_, { followerId, followingId }) => {
      return await followDB.unfollow(followerId, followingId);
    },

    // Supprimer un post
    deletePost: async (_, { postId }) => {
      return await postDB.delete(postId);
    },

    // Supprimer un commentaire
    deleteComment: async (_, { commentId }) => {
      return await commentDB.delete(commentId);
    },
  },

  // Resolvers pour les champs imbriqués
  User: {
    posts: async (user) => await postDB.getByUserId(user.id),

    followers: async (user) => await followDB.getFollowers(user.id),

    following: async (user) => await followDB.getFollowing(user.id),

    followerCount: async (user) => {
      const follows = await followDB.getAll();
      return follows.filter((follow) => follow.followingId === user.id).length;
    },

    followingCount: async (user) => {
      const follows = await followDB.getAll();
      return follows.filter((follow) => follow.followerId === user.id).length;
    },
  },

  Post: {
    author: async (post) => await userDB.getById(post.userId),

    comments: async (post) => await commentDB.getByPostId(post.id),

    likes: async (post) => await likeDB.getByPostId(post.id),

    likeCount: async (post) => {
      const likes = await likeDB.getByPostId(post.id);
      return likes.length;
    },

    commentCount: async (post) => {
      const comments = await commentDB.getByPostId(post.id);
      return comments.length;
    },
  },

  Comment: {
    author: async (comment) => await userDB.getById(comment.userId),

    post: async (comment) => await postDB.getById(comment.postId),
  },

  Like: {
    user: async (like) => await userDB.getById(like.userId),

    post: async (like) => await postDB.getById(like.postId),
  },

  Follow: {
    follower: async (follow) => await userDB.getById(follow.followerId),

    following: async (follow) => await userDB.getById(follow.followingId),
  },
};
