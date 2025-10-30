interface Game {
    id: string
    title: string
    platform: string[]
}
interface AddGameProps {
    game: Omit<Game, 'id'>
}
interface UpdateGameProps {
    id: string
    params: Omit<Game, 'id'>
}
interface Author {
    id: string
    name: string
    verified: boolean
}
interface Review {
    id: string
    rating: number
    content: string
    game_id: string
    author_id: string
}
interface ResourceId {
    id: string
}
