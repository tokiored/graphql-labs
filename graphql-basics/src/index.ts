import { ApolloServer } from '@apollo/server'
import { startStandaloneServer } from '@apollo/server/standalone'

// db
import db from './_db.js'

// Graph type definitions
import { typeDefs } from './schema.js'

// Graph Resolver
const resolvers = {
    // entry points
    Query: {
        games() {
            return db.games
        },
        game(_, { id }: ResourceId) {
            return db.games.find((item) => item.id === id)
        },
        authors() {
            return db.authors
        },
        author(_, { id }: ResourceId) {
            return db.authors.find((item) => item.id === id)
        },
        reviews() {
            return db.reviews
        },
        review(_, { id }: ResourceId) {
            return db.reviews.find((item) => item.id === id)
        },
    },
    // nested requests
    Game: {
        reviews(parent: Game): Review[] {
            return db.reviews.filter((i) => i.game_id === parent.id)
        },
    },
    Author: {
        reviews(parent: Author): Review[] {
            return db.reviews.filter((i) => i.author_id === parent.id)
        },
    },
    Review: {
        game(parent: Review): Game {
            return db.games.find((i) => i.id === parent.game_id)
        },
        author(parent: Review): Author {
            return db.authors.find((i) => i.id === parent.author_id)
        },
    },
    // mutations
    Mutation: {
        addGame(_, { game }: AddGameProps): Game {
            const length = 10
            const data: Game = {
                ...game,
                id: Math.random()
                    .toString(36)
                    .substring(2, 2 + length),
            }
            db.games.push(data)
            return data
        },
        deleteGame(_, { id }: ResourceId): Game[] {
            return db.games.filter((i) => i.id !== id)
        },
        updateGame(_, { id, params }: UpdateGameProps): Game {
            const data = db.games.map((game) => {
                if (game.id === id) {
                    return {
                        ...game,
                        ...params,
                    }
                }
                return game
            })
            return data.find((i) => i.id === id)
        },
    },
}
const port = 4000
const server = new ApolloServer({ typeDefs, resolvers })

const { url } = await startStandaloneServer(server, { listen: { port } })
console.log('Server listining on port', port)
