export const typeDefs = `#graphql
    # types
    type Game {
        id: ID!,
        title: String!,
        platform: [String!]!
        reviews: [Review!]
    }
    type Review {
        id: ID!
        rating: Int!
        content: String!
        game: Game!
        author: Author!
    }
    type Author {
        id: ID!
        name: String!
        verified: Boolean!
        reviews: [Review!]
    }
    # exposed endpoints
    type Query {
        games: [Game]
        game(id: ID): Game
        reviews: [Review]
        review(id: ID): Review
        authors: [Author]
        author(id: ID): Author
    } 
    # mutations
    input AddGameInput{
        title: String!,
        platform: [String!]!
    }
    input UpdateGameInput{
        title: String,
        platform: [String!]
    }
    type Mutation {
        addGame(game: AddGameInput): Game
        updateGame(id: ID!, params: UpdateGameInput!): Game
        deleteGame(id: ID!): [Game]
    }
`
