function Header() {
    const list = [1, 2, 3, 4, 5, 6]
    return (
        <>
            {list.map((number) =>
                <ul key={number}>
                    <li>{number}</li>
                </ul>
            )}
        </>
    )
}
export default Header;