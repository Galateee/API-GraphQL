import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import { initialData } from './initialData.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Fichier de base de données
const file = join(__dirname, 'db.json');

// Configuration de lowdb
const adapter = new JSONFile(file);
const db = new Low(adapter, {});

// Initialiser la base de données
export async function initDatabase() {
  await db.read();

  // Si la base de données est vide, initialiser avec les données par défaut
  if (!db.data || Object.keys(db.data).length === 0) {
    db.data = initialData;
    await db.write();
    console.log('Base de données initialisée avec les données par défaut');
  } else {
    console.log('Base de données chargée');
  }
}

// Fonctions pour gérer les utilisateurs
export const userDB = {
  getAll: async () => {
    await db.read();
    return db.data.users;
  },

  getById: async (id) => {
    await db.read();
    return db.data.users.find((user) => user.id === id);
  },

  getByUsername: async (username) => {
    await db.read();
    return db.data.users.find((user) => user.username === username);
  },

  create: async (userData) => {
    await db.read();
    const newUser = {
      id: String(db.data.users.length + 1),
      ...userData,
      createdAt: new Date().toISOString().split('T')[0],
    };
    db.data.users.push(newUser);
    await db.write();
    return newUser;
  },
};

// Fonctions pour gérer les posts
export const postDB = {
  getAll: async () => {
    await db.read();
    return db.data.posts;
  },

  getById: async (id) => {
    await db.read();
    return db.data.posts.find((post) => post.id === id);
  },

  getByUserId: async (userId) => {
    await db.read();
    return db.data.posts.filter((post) => post.userId === userId);
  },

  create: async (postData) => {
    await db.read();
    const newPost = {
      id: String(db.data.posts.length + 1),
      ...postData,
      createdAt: new Date().toISOString(),
    };
    db.data.posts.push(newPost);
    await db.write();
    return newPost;
  },

  delete: async (id) => {
    await db.read();
    const index = db.data.posts.findIndex((post) => post.id === id);
    if (index > -1) {
      db.data.posts.splice(index, 1);
      // Supprimer aussi les commentaires et likes associés
      db.data.comments = db.data.comments.filter((c) => c.postId !== id);
      db.data.likes = db.data.likes.filter((l) => l.postId !== id);
      await db.write();
      return true;
    }
    return false;
  },
};

// Fonctions pour gérer les commentaires
export const commentDB = {
  getAll: async () => {
    await db.read();
    return db.data.comments;
  },

  getByPostId: async (postId) => {
    await db.read();
    return db.data.comments.filter((comment) => comment.postId === postId);
  },

  create: async (commentData) => {
    await db.read();
    const newComment = {
      id: String(db.data.comments.length + 1),
      ...commentData,
      createdAt: new Date().toISOString(),
    };
    db.data.comments.push(newComment);
    await db.write();
    return newComment;
  },

  delete: async (id) => {
    await db.read();
    const index = db.data.comments.findIndex((comment) => comment.id === id);
    if (index > -1) {
      db.data.comments.splice(index, 1);
      await db.write();
      return true;
    }
    return false;
  },
};

// Fonctions pour gérer les likes
export const likeDB = {
  getAll: async () => {
    await db.read();
    return db.data.likes;
  },

  getByPostId: async (postId) => {
    await db.read();
    return db.data.likes.filter((like) => like.postId === postId);
  },

  add: async (postId, userId) => {
    await db.read();
    // Vérifier si le like existe déjà
    const existingLike = db.data.likes.find(
      (like) => like.postId === postId && like.userId === userId
    );

    if (existingLike) {
      return existingLike;
    }

    const newLike = {
      id: String(db.data.likes.length + 1),
      postId,
      userId,
    };
    db.data.likes.push(newLike);
    await db.write();
    return newLike;
  },

  remove: async (postId, userId) => {
    await db.read();
    const index = db.data.likes.findIndex(
      (like) => like.postId === postId && like.userId === userId
    );

    if (index > -1) {
      db.data.likes.splice(index, 1);
      await db.write();
      return true;
    }
    return false;
  },
};

// Fonctions pour gérer les relations d'abonnement
export const followDB = {
  getAll: async () => {
    await db.read();
    return db.data.follows;
  },

  getFollowers: async (userId) => {
    await db.read();
    const followerIds = db.data.follows
      .filter((follow) => follow.followingId === userId)
      .map((follow) => follow.followerId);
    return db.data.users.filter((user) => followerIds.includes(user.id));
  },

  getFollowing: async (userId) => {
    await db.read();
    const followingIds = db.data.follows
      .filter((follow) => follow.followerId === userId)
      .map((follow) => follow.followingId);
    return db.data.users.filter((user) => followingIds.includes(user.id));
  },

  follow: async (followerId, followingId) => {
    await db.read();
    // Vérifier si la relation existe déjà
    const existingFollow = db.data.follows.find(
      (follow) =>
        follow.followerId === followerId && follow.followingId === followingId
    );

    if (existingFollow) {
      return existingFollow;
    }

    const newFollow = {
      id: String(db.data.follows.length + 1),
      followerId,
      followingId,
    };
    db.data.follows.push(newFollow);
    await db.write();
    return newFollow;
  },

  unfollow: async (followerId, followingId) => {
    await db.read();
    const index = db.data.follows.findIndex(
      (follow) =>
        follow.followerId === followerId && follow.followingId === followingId
    );

    if (index > -1) {
      db.data.follows.splice(index, 1);
      await db.write();
      return true;
    }
    return false;
  },
};
