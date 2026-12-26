function Wrapper({ children, color = "blue" }) {
    return (
        <div style={{ color: color, border: "5px solid green", width: "50%", margin: "10px" }}>
            {children}
        </div>
    )
}

export default Wrapper;