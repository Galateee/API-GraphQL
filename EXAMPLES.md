# Exemples de requêtes GraphQL - Réseau Social

## QUERIES

### 1. Récupérer tous les utilisateurs

```graphql
query {
  users {
    id
    username
    email
    bio
    followerCount
    followingCount
  }
}
```

### 2. Récupérer un utilisateur complet avec ses relations

```graphql
query {
  user(id: "1") {
    username
    email
    bio
    avatar
    followerCount
    followingCount
    posts {
      id
      content
      imageUrl
      likeCount
      commentCount
      createdAt
    }
    followers {
      username
      avatar
    }
    following {
      username
      avatar
    }
  }
}
```

### 3. Récupérer tous les posts avec détails

```graphql
query {
  posts {
    id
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
      createdAt
    }
  }
}
```

### 4. Récupérer le feed d'un utilisateur (posts des abonnements)

```graphql
query {
  feed(userId: "1") {
    id
    content
    imageUrl
    createdAt
    author {
      username
      avatar
      bio
    }
    likeCount
    commentCount
    comments {
      content
      author {
        username
      }
    }
    likes {
      user {
        username
      }
    }
  }
}
```

### 5. Récupérer les posts d'un utilisateur spécifique

```graphql
query {
  postsByUser(userId: "1") {
    id
    content
    imageUrl
    likeCount
    commentCount
    createdAt
  }
}
```

### 6. Récupérer les détails d'un post

```graphql
query {
  post(id: "1") {
    content
    imageUrl
    createdAt
    author {
      username
      avatar
    }
    comments {
      content
      createdAt
      author {
        username
        avatar
      }
    }
    likes {
      user {
        username
        avatar
      }
    }
    likeCount
    commentCount
  }
}
```

### 7. Récupérer les abonnés d'un utilisateur

```graphql
query {
  followers(userId: "1") {
    username
    avatar
    bio
    followerCount
  }
}
```

### 8. Récupérer les abonnements d'un utilisateur

```graphql
query {
  following(userId: "1") {
    username
    avatar
    bio
    followerCount
  }
}
```

---

## MUTATIONS

### 1. Créer un nouvel utilisateur

```graphql
mutation {
  createUser(
    username: "nouveau_user"
    email: "nouveau@example.com"
    bio: "Je suis nouveau sur le réseau ! 👋"
    avatar: "https://i.pravatar.cc/150?img=10"
  ) {
    id
    username
    email
    bio
    createdAt
  }
}
```

### 2. Créer un nouveau post

```graphql
mutation {
  createPost(
    userId: "1"
    content: "Voici mon nouveau post GraphQL ! 🚀"
    imageUrl: "https://picsum.photos/600/400?random=10"
  ) {
    id
    content
    imageUrl
    createdAt
    author {
      username
    }
  }
}
```

### 3. Ajouter un commentaire

```graphql
mutation {
  createComment(postId: "1", userId: "2", content: "Super post ! J'adore 😍") {
    id
    content
    createdAt
    author {
      username
    }
    post {
      content
    }
  }
}
```

### 4. Ajouter un like sur un post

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

### 5. Retirer un like

```graphql
mutation {
  removeLike(postId: "1", userId: "2")
}
```

### 6. Suivre un utilisateur

```graphql
mutation {
  followUser(followerId: "2", followingId: "5") {
    id
    follower {
      username
      followingCount
    }
    following {
      username
      followerCount
    }
  }
}
```

### 7. Ne plus suivre un utilisateur

```graphql
mutation {
  unfollowUser(followerId: "2", followingId: "5")
}
```

### 8. Supprimer un post

```graphql
mutation {
  deletePost(postId: "7")
}
```

### 9. Supprimer un commentaire

```graphql
mutation {
  deleteComment(commentId: "8")
}
```

---

## REQUÊTES COMPLEXES

### Profil utilisateur complet avec statistiques

```graphql
query UserProfile {
  user(id: "1") {
    username
    email
    bio
    avatar
    createdAt
    followerCount
    followingCount

    posts {
      id
      content
      imageUrl
      likeCount
      commentCount
      createdAt
    }

    followers {
      username
      avatar
      followerCount
    }

    following {
      username
      avatar
      followerCount
    }
  }
}
```

### Feed social complet

```graphql
query SocialFeed {
  feed(userId: "1") {
    id
    content
    imageUrl
    createdAt

    author {
      username
      avatar
      bio
    }

    likeCount
    commentCount

    comments {
      content
      createdAt
      author {
        username
        avatar
      }
    }

    likes {
      user {
        username
        avatar
      }
    }
  }
}
```

### Créer un post et récupérer les détails complets

```graphql
mutation CreatePostWithDetails {
  createPost(
    userId: "1"
    content: "Découverte de GraphQL, c'est génial ! 💻"
    imageUrl: "https://picsum.photos/600/400?random=20"
  ) {
    id
    content
    imageUrl
    createdAt
    author {
      username
      avatar
      followerCount
    }
    likeCount
    commentCount
  }
}
```

---

## NOTES D'UTILISATION

1. **Apollo Studio** : Rendez-vous sur http://localhost:4000/ pour utiliser l'interface graphique d'Apollo Studio
2. **Variables** : Vous pouvez utiliser des variables dans vos requêtes pour plus de flexibilité
3. **IDs** : Les IDs utilisent des strings ("1", "2", etc.)
4. **Dates** : Les dates sont au format ISO 8601
5. **Images** : Les URLs d'images utilisent Picsum et Pravatar pour les exemples

## TEST RAPIDE

Pour tester rapidement, copiez cette requête dans Apollo Studio :

```graphql
{
  users {
    username
    followerCount
  }
  posts {
    content
    author {
      username
    }
    likeCount
  }
}
```
