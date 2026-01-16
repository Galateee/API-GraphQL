# GraphQL Social Network API

API GraphQL simulant un réseau social avec profils utilisateurs, posts, commentaires et système d'abonnement.

## Installation

```bash
npm install
```

## Démarrage

```bash
# Mode développement (avec nodemon)
npm run dev

# Mode production
npm start
```

Le serveur démarre sur `http://localhost:4000`

## Base de Données

Ce projet utilise **lowdb**, une base de données JSON simple et légère :

- Les données sont stockées dans `src/db/db.json`
- Au premier lancement, la base est initialisée avec des données de test
- Toutes les modifications (création, suppression) sont **persistantes**
- Les données survivent aux redémarrages du serveur

## Structure du Projet

```
src/
├── db/
│   ├── database.js       # Configuration lowdb et fonctions CRUD
│   ├── initialData.js    # Données initiales
│   └── db.json          # Fichier de base de données (généré)
├── schema/
│   └── typeDefs.js       # Schéma GraphQL
├── resolvers/
│   └── resolvers.js      # Resolvers GraphQL
└── index.js              # Point d'entrée du serveur
```

## Fonctionnalités

### Types principaux

- **User** : Profil utilisateur avec username, email, bio, avatar
- **Post** : Publications avec contenu texte et images
- **Comment** : Commentaires sur les posts
- **Like** : System de likes
- **Follow** : Relations d'abonnement entre utilisateurs

### Queries disponibles

```graphql
# Récupérer tous les utilisateurs
users

# Récupérer un utilisateur spécifique
user(id: ID!)
userByUsername(username: String!)

# Récupérer les posts
posts
post(id: ID!)
postsByUser(userId: ID!)
feed(userId: ID!)  # Posts des utilisateurs suivis

# Récupérer les interactions
commentsByPost(postId: ID!)
likesByPost(postId: ID!)
followers(userId: ID!)
following(userId: ID!)
```

### Mutations disponibles

```graphql
# Créer du contenu
createUser(username: String!, email: String!, bio: String, avatar: String)
createPost(userId: ID!, content: String!, imageUrl: String)
createComment(postId: ID!, userId: ID!, content: String!)

# Gérer les interactions
addLike(postId: ID!, userId: ID!)
removeLike(postId: ID!, userId: ID!)
followUser(followerId: ID!, followingId: ID!)
unfollowUser(followerId: ID!, followingId: ID!)

# Supprimer du contenu
deletePost(postId: ID!)
deleteComment(commentId: ID!)
```

## Exemples de requêtes

### Récupérer un utilisateur avec ses posts et abonnés

```graphql
query {
  user(id: "1") {
    username
    email
    bio
    followerCount
    followingCount
    posts {
      content
      imageUrl
      likeCount
      commentCount
    }
    followers {
      username
      avatar
    }
  }
}
```

### Récupérer le feed d'un utilisateur

```graphql
query {
  feed(userId: "1") {
    content
    imageUrl
    createdAt
    author {
      username
      avatar
    }
    likeCount
    commentCount
    comments {
      content
      author {
        username
      }
    }
  }
}
```

### Créer un post

```graphql
mutation {
  createPost(
    userId: "1"
    content: "Mon nouveau post !"
    imageUrl: "https://example.com/image.jpg"
  ) {
    id
    content
    createdAt
    author {
      username
    }
  }
}
```

### Ajouter un like

```graphql
mutation {
  addLike(postId: "1", userId: "2") {
    id
    user {
      username
    }
    post {
      content
      likeCount
    }
  }
}
```

### Suivre un utilisateur

```graphql
mutation {
  followUser(followerId: "1", followingId: "2") {
    follower {
      username
    }
    following {
      username
    }
  }
}
```

## Données de test

Au premier lancement, la base de données est initialisée avec 5 utilisateurs, plusieurs posts, commentaires et relations d'abonnement. Ces données sont stockées dans `src/db/db.json` et **persistent** entre les redémarrages du serveur.

Pour réinitialiser la base de données, supprimez simplement le fichier `src/db/db.json` et redémarrez le serveur.

## Technologie

- Apollo Server 4
- GraphQL
- lowdb (base de données JSON)
- Node.js avec modules ES6
