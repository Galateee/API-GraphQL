import gql from 'graphql-tag';

export const typeDefs = gql`
  type User {
    id: ID!
    username: String!
    email: String!
    bio: String
    avatar: String
    createdAt: String!
    posts: [Post!]!
    followers: [User!]!
    following: [User!]!
    followerCount: Int!
    followingCount: Int!
  }

  type Post {
    id: ID!
    content: String!
    imageUrl: String
    createdAt: String!
    author: User!
    comments: [Comment!]!
    likes: [Like!]!
    likeCount: Int!
    commentCount: Int!
  }

  type Comment {
    id: ID!
    content: String!
    createdAt: String!
    author: User!
    post: Post!
  }

  type Like {
    id: ID!
    user: User!
    post: Post!
  }

  type Follow {
    id: ID!
    follower: User!
    following: User!
  }

  type Query {
    # Récupérer tous les utilisateurs
    users: [User!]!

    # Récupérer un utilisateur par ID
    user(id: ID!): User

    # Récupérer un utilisateur par username
    userByUsername(username: String!): User

    # Récupérer tous les posts
    posts: [Post!]!

    # Récupérer un post par ID
    post(id: ID!): Post

    # Récupérer les posts d'un utilisateur
    postsByUser(userId: ID!): [Post!]!

    # Récupérer le feed (posts des utilisateurs suivis)
    feed(userId: ID!): [Post!]!

    # Récupérer les commentaires d'un post
    commentsByPost(postId: ID!): [Comment!]!

    # Récupérer les likes d'un post
    likesByPost(postId: ID!): [Like!]!

    # Récupérer les abonnés d'un utilisateur
    followers(userId: ID!): [User!]!

    # Récupérer les abonnements d'un utilisateur
    following(userId: ID!): [User!]!
  }

  type Mutation {
    # Créer un utilisateur
    createUser(
      username: String!
      email: String!
      bio: String
      avatar: String
    ): User!

    # Créer un post
    createPost(userId: ID!, content: String!, imageUrl: String): Post!

    # Créer un commentaire
    createComment(postId: ID!, userId: ID!, content: String!): Comment!

    # Ajouter un like
    addLike(postId: ID!, userId: ID!): Like!

    # Retirer un like
    removeLike(postId: ID!, userId: ID!): Boolean!

    # Suivre un utilisateur
    followUser(followerId: ID!, followingId: ID!): Follow!

    # Ne plus suivre un utilisateur
    unfollowUser(followerId: ID!, followingId: ID!): Boolean!

    # Supprimer un post
    deletePost(postId: ID!): Boolean!

    # Supprimer un commentaire
    deleteComment(commentId: ID!): Boolean!
  }
`;
