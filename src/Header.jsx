import popcornLogo from '/src/assets/popcorn.png';

export default function Header() {

    return (
        <header className="header">
            <img className="logo" src={popcornLogo} alt="red popcorn bucket filled with corn in simple pixel graphic"/>
            <h1 className="header-title">PopChoice</h1>
        </header>
    )
}
