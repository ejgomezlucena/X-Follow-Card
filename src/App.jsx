import './App.css'
import {XFollowCard} from "./XFollowCard.jsx";

const users = [
    {
        userName: 'kikeronicus',
        name: 'Kike GL',
        isFollowing: true
    },
    {
        userName: 'mariamneurotic',
        name: '🌙Miss Atomic Bomb',
        isFollowing: false
    },
    {
        userName: 'GlopToni',
        name: 'ToniGlop',
        isFollowing: true
    },
    {
        userName: 'josemflores89',
        name: 'José',
        isFollowing: false
    }
]

export function App () {
    return (
        <section className='App'>
            {users.map(({ userName, name, isFollowing }) => (
                <XFollowCard
                    key={userName}
                    userName={userName}
                    initialIsFollowing={isFollowing}
                >
                    {name}
                </XFollowCard>
            ))}
        </section>
    )
}
